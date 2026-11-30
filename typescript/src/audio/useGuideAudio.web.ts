import { useEffect, useRef, useState } from 'react';
import { Asset } from 'expo-asset';

import { MAIN_START_INDEX, routePoints } from '../data/route';
import type { AudioStatus } from './guideAudioState';
import { GuidePlayback } from './guidePlayback';
import type { GuideAudio } from './useGuideAudio';

// Safari сохраняет разрешение на звук у конкретного <audio>.
// Оба элемента живут до закрытия приложения и запускаются по очереди.
const SILENCE =
  'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';

function uriOf(source: number | null | undefined): string | null {
  return source == null ? null : Asset.fromModule(source).uri;
}

function createAudio() {
  const audio = new Audio();
  audio.preload = 'metadata';
  return audio;
}

export function useGuideAudio(playbackRate: number): GuideAudio {
  const [main] = useState(createAudio);
  const [notice] = useState(createAudio);
  const [currentIndex, setCurrentIndex] = useState(MAIN_START_INDEX);
  const [status, setStatus] = useState<AudioStatus>('ready');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);
  const [shortAnnouncement, setShortAnnouncement] = useState(false);
  const rate = useRef(playbackRate);
  rate.current = playbackRate;
  const mainRevision = useRef(0);
  const noticeRevision = useRef(0);
  const storyStatus = useRef<AudioStatus>('ready');

  const updateStoryStatus = (value: AudioStatus) => {
    storyStatus.current = value;
    setStatus(value);
  };

  const [playback] = useState(() => {
    const pauseStory = () => {
      mainRevision.current++;
      main.pause();
      main.muted = false;
      if (storyStatus.current === 'playing' || storyStatus.current === 'loading') {
        updateStoryStatus('paused');
      }
    };

    const playStory = () => {
      const revision = ++mainRevision.current;
      main.muted = false;
      if (main.ended || storyStatus.current === 'ended') main.currentTime = 0;
      if (main.error) main.load();
      updateStoryStatus('loading');
      main.play().catch((error: unknown) => {
        if (revision !== mainRevision.current) return;
        controller.storyFailed();
        updateStoryStatus(error instanceof DOMException && error.name === 'NotAllowedError' ? 'blocked' : 'error');
      });
    };

    const controller = new GuidePlayback({
      hasStory: (index) => routePoints[index]?.audioRu != null,
      pauseStory,
      playStory,
      selectStory(index, play, towardVeteranov) {
        pauseStory();
        const point = routePoints[index];
        const alternate = towardVeteranov ? point.audioRuTowardVeteranov : undefined;
        const uri = uriOf(alternate ?? point.audioRu);
        setCurrentIndex(index);
        setShortAnnouncement(alternate != null);
        setCurrentTime(0);
        if (uri && main.getAttribute('src') === uri && !main.error) {
          main.currentTime = 0;
          setDuration(Number.isFinite(main.duration) ? main.duration : 0);
        } else {
          setDuration(0);
          if (uri) main.src = uri;
          else main.removeAttribute('src');
          main.load();
        }
        main.defaultPlaybackRate = rate.current;
        main.playbackRate = rate.current;
        updateStoryStatus(uri ? 'ready' : 'error');
        if (play) playStory();
      },
      playNotice(source) {
        const revision = ++noticeRevision.current;
        notice.pause();
        notice.muted = false;
        const uri = uriOf(source);
        if (!uri) {
          controller.noticeEnded();
          return;
        }
        if (notice.getAttribute('src') !== uri) notice.src = uri;
        else notice.currentTime = 0;
        setStatus('notice');
        notice.play().catch(() => {
          if (noticeRevision.current === revision) controller.noticeEnded();
        });
      },
      stopNotice() {
        noticeRevision.current++;
        notice.pause();
        notice.muted = false;
        setStatus(storyStatus.current);
      },
    }, MAIN_START_INDEX);
    return controller;
  });

  useEffect(() => {
    const first = uriOf(routePoints[MAIN_START_INDEX].audioRu);
    if (first && !main.src) main.src = first;

    const onPlaying = () => {
      if (!playback.wantsStory || playback.noticeActive || main.paused) return;
      updateStoryStatus('playing');
      setStarted(true);
    };
    const onWaiting = () => {
      if (playback.wantsStory && !playback.noticeActive && !main.paused) updateStoryStatus('loading');
    };
    const onPause = () => {
      if (main.paused && !main.ended && storyStatus.current === 'playing') {
        playback.storyPaused();
        updateStoryStatus('paused');
      }
    };
    const onTime = () => setCurrentTime(main.currentTime);
    const onDuration = () => setDuration(Number.isFinite(main.duration) ? main.duration : 0);
    const onEnded = () => {
      if (!main.ended || !playback.wantsStory || playback.noticeActive) return;
      onTime();
      updateStoryStatus('ended');
      playback.storyEnded();
    };
    const onError = () => {
      if (!main.error || playback.noticeActive) return;
      playback.storyFailed();
      updateStoryStatus('error');
    };
    const onNoticeEnd = () => {
      if (notice.ended || notice.error) playback.noticeEnded();
    };

    main.addEventListener('playing', onPlaying);
    main.addEventListener('waiting', onWaiting);
    main.addEventListener('pause', onPause);
    main.addEventListener('timeupdate', onTime);
    main.addEventListener('seeked', onTime);
    main.addEventListener('loadedmetadata', onDuration);
    main.addEventListener('durationchange', onDuration);
    main.addEventListener('ended', onEnded);
    main.addEventListener('error', onError);
    notice.addEventListener('ended', onNoticeEnd);
    notice.addEventListener('error', onNoticeEnd);

    return () => {
      main.removeEventListener('playing', onPlaying);
      main.removeEventListener('waiting', onWaiting);
      main.removeEventListener('pause', onPause);
      main.removeEventListener('timeupdate', onTime);
      main.removeEventListener('seeked', onTime);
      main.removeEventListener('loadedmetadata', onDuration);
      main.removeEventListener('durationchange', onDuration);
      main.removeEventListener('ended', onEnded);
      main.removeEventListener('error', onError);
      notice.removeEventListener('ended', onNoticeEnd);
      notice.removeEventListener('error', onNoticeEnd);
      mainRevision.current++;
      noticeRevision.current++;
      main.pause();
      notice.pause();
      main.muted = false;
      notice.muted = false;
    };
  }, [main, notice, playback]);

  useEffect(() => {
    const unlock = (audio: HTMLAudioElement, revision: { current: number }) => {
      if (!audio.paused) return;
      if (!audio.src) audio.src = SILENCE;
      const before = revision.current;
      const time = audio.currentTime;
      audio.muted = true;
      audio.play().catch(() => {}).finally(() => {
        // Команда с кнопки или из GPS уже управляет этим элементом.
        if (before !== revision.current) return;
        audio.pause();
        audio.currentTime = time;
        audio.muted = false;
      });
    };
    const events = ['click', 'pointerup', 'touchend', 'keydown'] as const;
    const remove = () => events.forEach((name) => document.removeEventListener(name, onGesture, true));
    const onGesture = () => {
      if (!playback.wantsStory && !playback.noticeActive) unlock(main, mainRevision);
      if (!playback.noticeActive) unlock(notice, noticeRevision);
      remove();
    };
    events.forEach((name) => document.addEventListener(name, onGesture, true));
    return remove;
  }, [main, notice, playback]);

  useEffect(() => {
    main.defaultPlaybackRate = playbackRate;
    main.playbackRate = playbackRate;
  }, [main, playbackRate]);

  const seekTo = (seconds: number) => {
    if (!Number.isFinite(main.duration) || !Number.isFinite(seconds)) return;
    main.currentTime = Math.min(Math.max(seconds, 0), main.duration);
    if (storyStatus.current === 'ended' && main.currentTime < main.duration) {
      storyStatus.current = 'paused';
      if (!playback.noticeActive) setStatus('paused');
    }
  };

  useEffect(() => {
    const session = navigator.mediaSession;
    if (!session || typeof MediaMetadata === 'undefined') return;
    const point = routePoints[currentIndex];
    const artwork = uriOf(point.image);
    session.metadata = new MediaMetadata({
      title: status === 'notice' ? 'Служебное сообщение' : point.name,
      artist: 'Аудиогид · 343Э',
      artwork: artwork && status !== 'notice' ? [{ src: artwork }] : [],
    });
  }, [currentIndex, status]);

  useEffect(() => {
    const session = navigator.mediaSession;
    if (!session) return;
    const handlers: [MediaSessionAction, MediaSessionActionHandler | null][] = [
      ['play', () => { if (!playback.storyActive) playback.toggle(); }],
      ['pause', () => { if (playback.storyActive) playback.toggle(); }],
      ['seekbackward', () => seekTo(main.currentTime - 15)],
      ['seekforward', () => seekTo(main.currentTime + 15)],
    ];
    const setHandler = ([action, handler]: typeof handlers[number]) => {
      try {
        session.setActionHandler(action, handler);
      } catch {
        // Действие не поддерживается браузером.
      }
    };
    handlers.forEach(setHandler);
    return () => handlers.forEach(([action]) => setHandler([action, null]));
  }, [main, playback]);

  return {
    currentIndex,
    playing: status === 'playing',
    currentTime,
    duration,
    started,
    status,
    shortAnnouncement,
    toggle: playback.toggle,
    seekTo,
    seekBy: (seconds) => seekTo(main.currentTime + seconds),
    select: playback.select,
    arriveAt: playback.arriveAt,
    playNotice: playback.playNotice,
    resumeOnRoute: playback.resumeOnRoute,
    clearQueue: playback.clearQueue,
  };
}
