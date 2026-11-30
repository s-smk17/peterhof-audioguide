import asyncio
from types import SimpleNamespace

import flet as ft
import flet_audio as fta

from app.audio import BACK_ON_ROUTE_AUDIO, OFF_ROUTE_AUDIO, AudioState, GuideAudio


class FakeAudio:
    def __init__(self, output, src, on_loaded, **kwargs):
        self.output = output
        self.src = src
        self.on_loaded = on_loaded
        self.playback_rate = 1.0
        self.audible = False
        self.fail = False

    def update(self):
        asyncio.create_task(self.on_loaded(None))

    async def pause(self):
        await asyncio.sleep(0)
        self.audible = False
        self.output.append(("pause", self.src))

    async def resume(self):
        await asyncio.sleep(0)
        if self.fail:
            raise RuntimeError("playback blocked")
        self.audible = True
        self.output.append(("play", self.src))

    async def play(self, _):
        await self.resume()

    async def seek(self, position):
        self.output.append(("seek", position.in_milliseconds))


def controller(monkeypatch):
    output = []
    monkeypatch.setattr(fta, "Audio", lambda **kwargs: FakeAudio(output, **kwargs))
    return GuideAudio(AudioState()), output


def event(state):
    return SimpleNamespace(state=state)


def test_pending_story_survives_manual_pause_and_multiple_gps_updates(monkeypatch):
    async def scenario():
        player, output = controller(monkeypatch)
        await player._handle_story_loaded(None)
        await asyncio.gather(player.arrive_at(0, True), player.arrive_at(1, True), player.arrive_at(1, True))
        await player._handle_state(event(fta.AudioState.PLAYING))
        await player.toggle()
        await player.arrive_at(2, True)
        assert player.state.current_index == 0
        assert player.state.status == "paused"
        await player.toggle()
        await player._handle_state(event(fta.AudioState.COMPLETED))
        await player._handle_state(event(fta.AudioState.COMPLETED))
        assert player.state.current_index == 2
        assert [source for command, source in output if command == "play"] == [
            "audio/point-01.mp3", "audio/point-01.mp3", "audio/point-02.mp3", "audio/point-03.mp3",
        ]

    asyncio.run(scenario())


def test_last_notice_finishes_before_resuming_the_story(monkeypatch):
    async def scenario():
        player, output = controller(monkeypatch)
        await player._handle_story_loaded(None)
        await player._handle_notice_loaded(None)
        await player.arrive_at(0, True)
        await player._handle_state(event(fta.AudioState.PLAYING))
        await player.play_notice(OFF_ROUTE_AUDIO, wait_for_route=True)
        assert player.state.status == "notice"
        assert player._notice.audible and not player._main.audible
        await player._handle_notice_state(event(fta.AudioState.COMPLETED))
        assert player.state.status == "paused"
        assert not player._notice.audible and not player._main.audible
        await player.play_notice(BACK_ON_ROUTE_AUDIO)
        await player._handle_notice_state(event(fta.AudioState.COMPLETED))
        assert player._main.audible and not player._notice.audible
        assert output[-2:] == [("pause", BACK_ON_ROUTE_AUDIO), ("play", "audio/point-01.mp3")]

    asyncio.run(scenario())


def test_manual_selection_discards_queue_and_seek_from_previous_stop(monkeypatch):
    async def scenario():
        player, output = controller(monkeypatch)
        await player._handle_story_loaded(None)
        await player.arrive_at(0, True)
        await player.arrive_at(1, True)
        await player.select(2, True)
        await player._handle_duration(SimpleNamespace(duration=ft.Duration(seconds=90)))
        await player.seek_to(12, 0)
        await player.seek_to(100, 2)
        assert player.state.current_time == 90
        assert [row for row in output if row[0] == "seek"] == [("seek", 90000)]
        await player._handle_state(event(fta.AudioState.COMPLETED))
        assert player.state.current_index == 2
        assert player.state.status == "ended"

    asyncio.run(scenario())


def test_play_failure_is_visible_and_can_be_retried(monkeypatch):
    async def scenario():
        player, _ = controller(monkeypatch)
        await player._handle_story_loaded(None)
        player._main.fail = True
        await player.toggle()
        assert player.state.status == "error"
        assert not player.state.playing
        player._main.fail = False
        await player.toggle()
        await player._handle_state(event(fta.AudioState.PLAYING))
        assert player.state.started and player.state.playing

    asyncio.run(scenario())


def test_direction_selects_short_announcement_or_full_recording(monkeypatch):
    async def scenario():
        player, output = controller(monkeypatch)
        await player._handle_story_loaded(None)
        await player.arrive_at(0, True, 1)
        await player.arrive_at(4, True, 1)
        await player._handle_state(event(fta.AudioState.COMPLETED))
        assert player.state.short_announcement
        assert output[-1] == ("play", "audio/point-05-toward-veteranov.mp3")
        await player.select(4, True)
        assert not player.state.short_announcement
        assert output[-1] == ("play", "audio/point-05.mp3")
        await player._handle_state(event(fta.AudioState.COMPLETED))
        await player.arrive_at(4, True, -1)
        assert not player.state.short_announcement
        assert output[-1] == ("play", "audio/point-05.mp3")

    asyncio.run(scenario())
