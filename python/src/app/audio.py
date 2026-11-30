"""Плеер аудиогида: рассказы об остановках и служебные фразы."""

import asyncio
from dataclasses import dataclass
from math import isfinite
from typing import Literal

import flet as ft
import flet_audio as fta

from app.data.route import MAIN_DIRECTION, MAIN_START_INDEX, ROUTE_POINTS

OFF_ROUTE_AUDIO = "audio/off-route.mp3"
BACK_ON_ROUTE_AUDIO = "audio/back-on-route.mp3"
LOAD_TIMEOUT = 8

PlaybackStatus = Literal["ready", "loading", "playing", "paused", "ended", "notice", "error"]
AUDIO_STATUS_LABEL: dict[PlaybackStatus, str] = {
    "ready": "ГОТОВО К ВОСПРОИЗВЕДЕНИЮ",
    "loading": "ЗАГРУЖАЕТСЯ",
    "playing": "СЕЙЧАС ИГРАЕТ",
    "paused": "НА ПАУЗЕ",
    "ended": "РАССКАЗ ЗАКОНЧИЛСЯ",
    "notice": "СЛУЖЕБНОЕ СООБЩЕНИЕ",
    "error": "НЕ УДАЛОСЬ ВКЛЮЧИТЬ ЗАПИСЬ",
}


@ft.observable
@dataclass
class AudioState:
    """То, что видно на экране."""

    current_index: int = MAIN_START_INDEX
    current_time: float = 0.0
    duration: float = 0.0
    started: bool = False
    status: PlaybackStatus = "ready"
    short_announcement: bool = False

    @property
    def playing(self) -> bool:
        return self.status == "playing"


class GuideAudio:
    def __init__(self, state: AudioState):
        self.state = state
        self._lock = asyncio.Lock()
        self._queue: list[tuple[int, bool]] = []
        self._wants_story = False
        self._paused_by_user = False
        self._waiting_for_route = False
        self._notice_active = False
        self._story_status: PlaybackStatus = "ready"
        self._story_revision = 0
        self._notice_revision = 0
        self._story_loaded = asyncio.Event()
        self._notice_loaded = asyncio.Event()

        self._main = fta.Audio(
            src=ROUTE_POINTS[state.current_index].audio_ru,
            release_mode=fta.ReleaseMode.STOP,
            on_loaded=self._handle_story_loaded,
            on_state_change=self._handle_state,
            on_position_change=self._handle_position,
            on_duration_change=self._handle_duration,
        )
        self._notice = fta.Audio(
            src=OFF_ROUTE_AUDIO,
            release_mode=fta.ReleaseMode.STOP,
            on_loaded=self._handle_notice_loaded,
            on_state_change=self._handle_notice_state,
        )

    def _show_story(self, status: PlaybackStatus) -> None:
        self._story_status = status
        if not self._notice_active:
            self.state.status = status

    async def _handle_story_loaded(self, _):
        self._story_loaded.set()

    async def _handle_notice_loaded(self, _):
        self._notice_loaded.set()

    async def _handle_state(self, e: fta.AudioStateChangeEvent):
        revision = self._story_revision
        if e.state == fta.AudioState.PLAYING:
            if self._wants_story and not self._notice_active and self._story_loaded.is_set():
                self.state.started = True
                self._show_story("playing")
        elif e.state == fta.AudioState.COMPLETED:
            async with self._lock:
                if revision != self._story_revision or not self._wants_story or not self._story_loaded.is_set():
                    return
                self._wants_story = False
                self.state.current_time = self.state.duration
                self._show_story("ended")
                if not self._notice_active and not self._waiting_for_route and not self._paused_by_user:
                    try:
                        await self._play_next()
                    except (RuntimeError, TimeoutError):
                        self._show_command_error()
        elif e.state == fta.AudioState.PAUSED and self._story_status == "playing":
            # Внешняя пауза, например после потери аудиофокуса.
            self._wants_story = False
            self._paused_by_user = True
            self._show_story("paused")

    async def _handle_notice_state(self, e: fta.AudioStateChangeEvent):
        if e.state != fta.AudioState.COMPLETED:
            return
        revision = self._notice_revision
        async with self._lock:
            if revision == self._notice_revision and self._notice_active:
                try:
                    await self._finish_notice()
                except (RuntimeError, TimeoutError):
                    self._show_command_error()

    async def _handle_position(self, e: fta.AudioPositionChangeEvent):
        if self._story_loaded.is_set() and self._story_status == "playing" and e.position >= 0:
            self.state.current_time = min(e.position / 1000, self.state.duration or float("inf"))

    async def _handle_duration(self, e: fta.AudioDurationChangeEvent):
        # Длительность может прийти до события loaded для нового источника.
        self.state.duration = max(e.duration.in_milliseconds / 1000, 0)

    async def _pause_story(self) -> None:
        self._story_revision += 1
        if self._story_status in ("playing", "loading"):
            self._show_story("paused")
        # Ждём подтверждения паузы, прежде чем запускать другой звук.
        await asyncio.wait_for(self._main.pause(), LOAD_TIMEOUT)

    async def _stop_notice(self) -> None:
        if not self._notice_active:
            return
        self._notice_revision += 1
        await asyncio.wait_for(self._notice.pause(), LOAD_TIMEOUT)
        self._notice_active = False
        self.state.status = self._story_status

    async def _start_story(self, restart: bool = False) -> None:
        if not ROUTE_POINTS[self.state.current_index].audio_ru:
            self._wants_story = False
            self._show_story("error")
            return
        if self._story_status == "ended" or (
            self.state.duration > 0 and self.state.current_time >= self.state.duration
        ):
            restart = True
        self._story_revision += 1
        self._wants_story = True
        self._show_story("loading")
        if restart:
            self.state.current_time = 0
        try:
            await asyncio.wait_for(self._story_loaded.wait(), LOAD_TIMEOUT)
            if restart:
                await asyncio.wait_for(self._main.play(0), LOAD_TIMEOUT)
            else:
                await asyncio.wait_for(self._main.resume(), LOAD_TIMEOUT)
        except (RuntimeError, TimeoutError):
            self._wants_story = False
            self._show_story("error")

    async def _choose(self, index: int, auto_play: bool, toward_veteranov: bool = False) -> None:
        await self._pause_story()
        self._wants_story = False
        point = ROUTE_POINTS[index]
        alternate = point.audio_ru_toward_veteranov if toward_veteranov else None
        source = alternate or point.audio_ru
        changes_source = self._main.src != source
        previous_time = self.state.current_time
        self.state.current_index = index
        self.state.short_announcement = alternate is not None
        self.state.current_time = 0
        if changes_source:
            self.state.duration = 0
        self._show_story("ready" if source else "error")
        if not source:
            return
        if source != self._main.src:
            self._story_loaded.clear()
            self._main.src = source
            self._main.update()
        if auto_play:
            await self._start_story(restart=not changes_source)
        elif not changes_source and previous_time > 0 and self._story_loaded.is_set():
            await asyncio.wait_for(self._main.seek(ft.Duration()), LOAD_TIMEOUT)

    async def _play_next(self) -> None:
        if self._queue:
            index, toward_veteranov = self._queue.pop(0)
            await self._choose(index, auto_play=True, toward_veteranov=toward_veteranov)

    async def _finish_notice(self) -> None:
        await self._stop_notice()
        if not self._waiting_for_route:
            await self._continue_story()

    async def _continue_story(self) -> None:
        if self._wants_story:
            await self._start_story()
        elif not self._paused_by_user:
            await self._play_next()

    async def set_rate(self, rate: float) -> None:
        async with self._lock:
            if self._main.playback_rate != rate:
                self._main.playback_rate = rate
                self._main.update()

    async def toggle(self) -> None:
        async with self._lock:
            pause = self._wants_story and not self._notice_active and not self._waiting_for_route
            try:
                await self._stop_notice()
                self._waiting_for_route = False
                self._paused_by_user = pause
                if pause:
                    self._wants_story = False
                    await self._pause_story()
                else:
                    await self._start_story()
            except (RuntimeError, TimeoutError):
                self._show_command_error()

    async def _seek_to(self, seconds: float) -> None:
        if not self._story_loaded.is_set() or self.state.duration <= 0 or not isfinite(seconds):
            return
        seconds = min(max(seconds, 0), self.state.duration)
        try:
            await asyncio.wait_for(self._main.seek(ft.Duration(milliseconds=int(seconds * 1000))), LOAD_TIMEOUT)
        except (RuntimeError, TimeoutError):
            return
        self.state.current_time = seconds
        if self._story_status == "ended" and seconds < self.state.duration:
            self._show_story("paused")

    async def seek_to(self, seconds: float, index: int | None = None, short_announcement: bool | None = None) -> None:
        async with self._lock:
            if index is not None and index != self.state.current_index:
                return
            if short_announcement is not None and short_announcement != self.state.short_announcement:
                return
            await self._seek_to(seconds)

    async def seek_by(self, seconds: float) -> None:
        async with self._lock:
            await self._seek_to(self.state.current_time + seconds)

    async def select(self, index: int, auto_play: bool = False) -> None:
        async with self._lock:
            if not 0 <= index < len(ROUTE_POINTS):
                return
            self.clear_queue()
            self._paused_by_user = not auto_play
            self._waiting_for_route = False
            try:
                await self._stop_notice()
                await self._choose(index, auto_play)
            except (RuntimeError, TimeoutError):
                self._show_command_error()

    async def arrive_at(self, index: int, auto_play: bool, direction: int = MAIN_DIRECTION) -> None:
        async with self._lock:
            if not 0 <= index < len(ROUTE_POINTS):
                return
            busy = self._wants_story or self._paused_by_user or self._notice_active
            toward_veteranov = direction == 1
            try:
                if not auto_play:
                    self.clear_queue()
                    if not busy and index != self.state.current_index:
                        await self._choose(index, auto_play=False, toward_veteranov=toward_veteranov)
                elif ROUTE_POINTS[index].audio_ru:
                    if busy:
                        if index != self.state.current_index and not any(i == index for i, _ in self._queue):
                            self._queue.append((index, toward_veteranov))
                    else:
                        self.clear_queue()
                        await self._choose(index, auto_play=True, toward_veteranov=toward_veteranov)
            except (RuntimeError, TimeoutError):
                self._show_command_error()

    async def play_notice(self, source: str, wait_for_route: bool = False) -> None:
        async with self._lock:
            try:
                await self._pause_story()
                await self._stop_notice()
            except (RuntimeError, TimeoutError):
                self._show_command_error()
                return
            self._notice_active = True
            self._waiting_for_route = wait_for_route
            self._notice_revision += 1
            self.state.status = "notice"
            try:
                if self._notice.src != source:
                    self._notice_loaded.clear()
                    self._notice.src = source
                    self._notice.update()
                await asyncio.wait_for(self._notice_loaded.wait(), LOAD_TIMEOUT)
                await asyncio.wait_for(self._notice.play(0), LOAD_TIMEOUT)
            except (RuntimeError, TimeoutError):
                try:
                    await self._finish_notice()
                except (RuntimeError, TimeoutError):
                    self._show_command_error()

    async def resume_on_route(self) -> None:
        async with self._lock:
            if not self._waiting_for_route:
                return
            self._waiting_for_route = False
            if not self._notice_active:
                try:
                    await self._continue_story()
                except (RuntimeError, TimeoutError):
                    self._show_command_error()

    def _show_command_error(self) -> None:
        self._wants_story = False
        self._story_status = "error"
        self.state.status = "error"

    def clear_queue(self) -> None:
        self._queue.clear()
