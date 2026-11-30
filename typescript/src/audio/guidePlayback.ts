type PlaybackOutput = {
  hasStory: (index: number) => boolean;
  selectStory: (index: number, play: boolean, towardVeteranov: boolean) => void;
  playStory: () => void;
  pauseStory: () => void;
  playNotice: (source: number) => void;
  stopNotice: () => void;
};

export class GuidePlayback {
  index: number;
  wantsStory = false;
  noticeActive = false;
  private waitingForRoute = false;
  private pausedByUser = false;
  private queue: { index: number; towardVeteranov: boolean }[] = [];

  private readonly output: PlaybackOutput;

  constructor(output: PlaybackOutput, initialIndex = 0) {
    this.output = output;
    this.index = initialIndex;
  }

  get storyActive() {
    return this.wantsStory && !this.noticeActive && !this.waitingForRoute;
  }

  clearQueue = () => {
    this.queue = [];
  };

  private choose(index: number, play: boolean, towardVeteranov = false) {
    this.index = index;
    this.wantsStory = play;
    this.output.selectStory(index, this.wantsStory, towardVeteranov);
  }

  private stopNotice() {
    if (!this.noticeActive) return;
    this.noticeActive = false;
    this.output.stopNotice();
  }

  select = (index: number, play = false) => {
    if (!this.output.hasStory(index)) return;
    this.clearQueue();
    this.stopNotice();
    this.waitingForRoute = false;
    this.pausedByUser = !play;
    this.choose(index, play);
  };

  toggle = () => {
    const pause = this.storyActive;
    this.stopNotice();
    this.waitingForRoute = false;
    this.pausedByUser = pause;
    this.wantsStory = !pause && this.output.hasStory(this.index);
    if (this.wantsStory) this.output.playStory();
    else this.output.pauseStory();
  };

  arriveAt = (index: number, autoPlay: boolean, direction: 1 | -1 = 1) => {
    if (!this.output.hasStory(index)) return;
    const towardVeteranov = direction === 1;
    if (!autoPlay) {
      this.clearQueue();
      if (!this.wantsStory && !this.pausedByUser && !this.noticeActive && index !== this.index) {
        this.choose(index, false, towardVeteranov);
      }
      return;
    }
    if (this.wantsStory || this.pausedByUser || this.noticeActive) {
      if (index !== this.index && !this.queue.some((stop) => stop.index === index)) {
        this.queue.push({ index, towardVeteranov });
      }
    } else {
      this.clearQueue();
      this.choose(index, true, towardVeteranov);
    }
  };

  storyEnded() {
    this.wantsStory = false;
    if (!this.noticeActive && !this.waitingForRoute && !this.pausedByUser) this.playNext();
  }

  storyFailed() {
    this.wantsStory = false;
  }

  storyPaused() {
    this.wantsStory = false;
    this.pausedByUser = true;
  }

  private playNext() {
    const next = this.queue.shift();
    if (next) this.choose(next.index, true, next.towardVeteranov);
  }

  playNotice = (source: number, waitForRoute = false) => {
    this.waitingForRoute = waitForRoute;
    this.noticeActive = true;
    this.output.pauseStory();
    this.output.playNotice(source);
  };

  noticeEnded() {
    if (!this.noticeActive) return;
    this.stopNotice();
    if (!this.waitingForRoute) this.continueStory();
  }

  resumeOnRoute = () => {
    if (!this.waitingForRoute) return;
    this.waitingForRoute = false;
    if (!this.noticeActive) this.continueStory();
  };

  private continueStory() {
    if (this.wantsStory) this.output.playStory();
    else if (!this.pausedByUser) this.playNext();
  }
}
