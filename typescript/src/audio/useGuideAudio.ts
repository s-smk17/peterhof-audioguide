import { useEffect, useRef, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer, type AudioStatus as ExpoAudioStatus } from 'expo-audio';

import { MAIN_START_INDEX, routePoints } from '../data/route';
import type { AudioStatus } from './guideAudioState';
import { GuidePlayback } from './guidePlayback';

export type GuideAudio = {
  currentIndex: number;
  playing: boolean;
  currentTime: number;
  duration: number;
  started: boolean;
  status: AudioStatus;
  shortAnnouncement: boolean;
  toggle: () => void;
  seekTo: (seconds: number) => void;
  seekBy: (seconds: number) => void;
  select: (index: number, autoPlay?: boolean) => void;
  arriveAt: (index: number, autoPlay: boolean, direction: 1 | -1) => void;
  playNotice: (source: number, waitForRoute?: boolean) => void;
  resumeOnRoute: () => void;
  clearQueue: () => void;
};

function nearEnd(status: ExpoAudioStatus) {
  return status.playbackState === 'ended' ||
    (status.duration > 0 && status.currentTime >= status.duration - 0.25);
}

export function useGuideAudio(playbackRate: number): GuideAudio {
  const player = useAudioPlayer(routePoints[MAIN_START_INDEX].audioRu, {
    updateInterval: 250,
    keepAudioSessionActive: true,
  });
  const notice = useAudioPlayer(null, { keepAudioSessionActive: true });
  const [currentIndex, setCurrentIndex] = useState(MAIN_START_INDEX);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<AudioStatus>('ready');
  const [shortAnnouncement, setShortAnnouncement] = useState(false);
  const storyStatus = useRef<AudioStatus>('ready');
  const loadedIndex = useRef(MAIN_START_INDEX);
  const loadedSource = useRef(routePoints[MAIN_START_INDEX].audioRu);
  const noticeSource = useRef<number | null>(null);
  const mainRevision = useRef(0);
  const noticeRevision = useRef(0);
  const rate = useRef(playbackRate);
  rate.current = playbackRate;

  const updateStoryStatus = (value: AudioStatus) => {
    storyStatus.current = value;
    setStatus(value);
  };

  const [playback] = useState(() => {
    const pauseStory = () => {
      mainRevision.current++;
      player.pause();
      if (storyStatus.current === 'playing' || storyStatus.current === 'loading') {
        updateStoryStatus('paused');
      }
    };

    const playStory = (restart = false) => {
      const revision = ++mainRevision.current;
      const start = () => {
        if (revision !== mainRevision.current) return;
        player.setPlaybackRate(rate.current);
        player.play();
      };
      const current = player.currentStatus;
      const previousStatus = storyStatus.current;
      updateStoryStatus('loading');
      if (previousStatus === 'error') {
        player.replace(loadedSource.current);
        start();
      } else if (current.isLoaded && (restart || previousStatus === 'ended' || current.playbackState === 'ended')) {
        player.seekTo(0).then(start).catch(() => {
          if (revision !== mainRevision.current) return;
          controller.storyFailed();
          updateStoryStatus('error');
        });
      } else {
        start();
      }
    };

    const controller = new GuidePlayback({
      hasStory: (index) => routePoints[index]?.audioRu != null,
      pauseStory,
      playStory,
      selectStory(index, play, towardVeteranov) {
        pauseStory();
        const point = routePoints[index];
        const alternate = towardVeteranov ? point.audioRuTowardVeteranov : undefined;
        const source = alternate ?? point.audioRu;
        const same = loadedSource.current === source && storyStatus.current !== 'error';
        loadedIndex.current = index;
        loadedSource.current = source;
        setCurrentIndex(index);
        setShortAnnouncement(alternate != null);
        setCurrentTime(0);
        setDuration(same ? player.currentStatus.duration : 0);
        updateStoryStatus(source != null ? 'ready' : 'error');
        if (source == null) return;
        if (!same) player.replace(source);
        player.updateLockScreenMetadata({ title: routePoints[index].name, artist: 'Аудиогид · 343Э' });
        if (play) playStory(same);
        else if (same && player.isLoaded) void player.seekTo(0).catch(() => {});
      },
      playNotice(source) {
        const revision = ++noticeRevision.current;
        player.setActiveForLockScreen(false);
        notice.pause();
        setStatus('notice');
        if (noticeSource.current !== source || !notice.isLoaded) {
          noticeSource.current = source;
          notice.replace(source);
          notice.play();
        } else {
          notice.seekTo(0).then(() => {
            if (revision === noticeRevision.current) notice.play();
          }).catch(() => {
            if (revision === noticeRevision.current) controller.noticeEnded();
          });
        }
      },
      stopNotice() {
        noticeRevision.current++;
        notice.pause();
        setStatus(storyStatus.current);
      },
    }, MAIN_START_INDEX);
    return controller;
  });

  useEffect(() => {
    void setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch(() => {});
  }, []);

  useEffect(() => {
    player.setPlaybackRate(playbackRate);
  }, [player, playbackRate]);

  useEffect(() => {
    const storyListener = player.addListener('playbackStatusUpdate', (event) => {
      const current = player.currentStatus;
      if (playback.noticeActive && current.playing) {
        player.pause();
        return;
      }
      if (routePoints[loadedIndex.current].audioRu == null) return;
      if (!playback.noticeActive && (event.error || current.playbackState === 'failed')) {
        playback.storyFailed();
        updateStoryStatus('error');
        return;
      }
      if (event.didJustFinish && playback.wantsStory && nearEnd(current)) {
        setCurrentTime(event.duration || event.currentTime);
        storyStatus.current = 'ended';
        if (!playback.noticeActive) setStatus('ended');
        playback.storyEnded();
        return;
      }
      if (!current.isLoaded) return;
      setCurrentTime(current.currentTime);
      setDuration(current.duration);
      if (playback.noticeActive || current.isBuffering) return;
      if (current.playing) {
        playback.wantsStory = true;
        if (storyStatus.current !== 'playing') {
          setStarted(true);
          updateStoryStatus('playing');
          player.setActiveForLockScreen(true, {
            title: routePoints[loadedIndex.current].name,
            artist: 'Аудиогид · 343Э',
          });
        }
      } else if (storyStatus.current === 'playing' && !nearEnd(current)) {
        playback.storyPaused();
        updateStoryStatus('paused');
      }
    });
    const noticeListener = notice.addListener('playbackStatusUpdate', (event) => {
      const current = notice.currentStatus;
      if (event.error || current.playbackState === 'failed' || (event.didJustFinish && nearEnd(current))) {
        playback.noticeEnded();
      }
    });
    return () => {
      storyListener.remove();
      noticeListener.remove();
      mainRevision.current++;
      noticeRevision.current++;
    };
  }, [player, notice, playback]);

  const seekTo = (seconds: number) => {
    const current = player.currentStatus;
    if (!current.isLoaded || current.duration <= 0 || !Number.isFinite(seconds)) return;
    const position = Math.min(Math.max(seconds, 0), current.duration);
    if (storyStatus.current === 'ended' && position < current.duration) {
      storyStatus.current = 'paused';
      if (!playback.noticeActive) setStatus('paused');
    }
    void player.seekTo(position).catch(() => {});
  };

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
    seekBy: (seconds) => seekTo(player.currentTime + seconds),
    select: playback.select,
    arriveAt: playback.arriveAt,
    playNotice: playback.playNotice,
    resumeOnRoute: playback.resumeOnRoute,
    clearQueue: playback.clearQueue,
  };
}
