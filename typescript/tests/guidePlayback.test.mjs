import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GuidePlayback } from '../src/audio/guidePlayback.ts';

function player() {
  const events = [];
  const directions = [];
  const playback = new GuidePlayback({
    hasStory: (index) => index >= 0 && index < 29,
    selectStory: (index, play, towardVeteranov) => {
      events.push(['select', index, play]);
      directions.push(towardVeteranov);
    },
    playStory: () => events.push(['play']),
    pauseStory: () => events.push(['pause']),
    playNotice: (notice) => events.push(['notice', notice]),
    stopNotice: () => events.push(['stop notice']),
  });
  return { playback, events, directions };
}

test('GPS queues several stops in order while a recording starts, plays or is paused', () => {
  const { playback, events } = player();
  playback.arriveAt(0, true);
  playback.arriveAt(1, true);
  playback.arriveAt(1, true);
  playback.toggle();
  playback.arriveAt(2, true);
  assert.equal(playback.index, 0);
  playback.toggle();
  playback.storyEnded();
  playback.storyEnded();
  playback.storyEnded();
  assert.deepEqual(events, [['select', 0, true], ['pause'], ['play'], ['select', 1, true], ['select', 2, true]]);
});

test('notices replace each other and the story resumes only after the final notice', () => {
  const { playback, events } = player();
  playback.arriveAt(0, true);
  playback.playNotice(100);
  playback.playNotice(101);
  playback.arriveAt(1, true);
  playback.noticeEnded();
  playback.storyEnded();
  assert.deepEqual(events, [
    ['select', 0, true], ['pause'], ['notice', 100], ['pause'], ['notice', 101],
    ['stop notice'], ['play'], ['select', 1, true],
  ]);
});

test('a manual selection cancels a notice and discards queued GPS stops', () => {
  const { playback, events } = player();
  playback.arriveAt(0, true);
  playback.arriveAt(1, true);
  playback.playNotice(100);
  playback.select(6, true);
  playback.noticeEnded();
  playback.storyEnded();
  assert.deepEqual(events.slice(-2), [['stop notice'], ['select', 6, true]]);
  assert.equal(playback.index, 6);
});

test('autoplay off clears the queue and can select a new stop only while idle', () => {
  const { playback, events } = player();
  playback.arriveAt(3, true);
  playback.arriveAt(4, true);
  playback.arriveAt(5, false);
  playback.storyEnded();
  playback.arriveAt(6, false);
  playback.select(29, true);
  assert.deepEqual(events, [['select', 3, true], ['select', 6, false]]);
});

test('an announcement does not resume a story paused by the user', () => {
  const { playback, events } = player();
  playback.select(0, true);
  playback.toggle();
  playback.playNotice(100);
  playback.arriveAt(1, true);
  playback.noticeEnded();
  assert.deepEqual(events.slice(-2), [['notice', 100], ['stop notice']]);
  assert.equal(playback.wantsStory, false);
  assert.equal(playback.index, 0);
});

test('a story interrupted off route stays paused until the rider returns', () => {
  const { playback, events } = player();
  playback.select(0, true);
  playback.playNotice(100, true);
  playback.noticeEnded();
  assert.deepEqual(events.at(-1), ['stop notice']);
  assert.equal(playback.storyActive, false);
  playback.playNotice(101);
  playback.noticeEnded();
  assert.deepEqual(events.slice(-2), [['stop notice'], ['play']]);
});

test('GPS keeps the direction of a queued stop and manual play requests the full recording', () => {
  const { playback, directions } = player();
  playback.arriveAt(0, true, -1);
  playback.arriveAt(4, true, 1);
  playback.storyEnded();
  playback.select(4, true);
  assert.deepEqual(directions, [false, true, false]);
});
