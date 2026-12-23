/**
 * Background wedding nasheed audio player ("Farhatu Umrina")
 * with smooth volume fade-in/fade-out and mute toggling.
 */
class AmbientWeddingAudio {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private isMuted = false;
  private fadeTimer: number | null = null;
  private readonly targetVolume = 0.18;
  private readonly src = '/assets/audio/farhatu-umrina.mp3';

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(this.src);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      el.addEventListener('ended', () => {
        if (!this.isMuted && this.isPlaying) {
          el.currentTime = 0;
          void el.play().catch(() => {});
        }
      });
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeTo(goalVolume: number, durationMs: number, onComplete?: () => void): void {
    const audio = this.audio;
    if (!audio) return;

    this.clearFade();
    const startVolume = audio.volume;
    const diff = goalVolume - startVolume;
    if (Math.abs(diff) < 0.005 || durationMs <= 0) {
      audio.volume = Math.max(0, Math.min(1, goalVolume));
      onComplete?.();
      return;
    }

    const stepMs = 30;
    const steps = Math.max(1, Math.round(durationMs / stepMs));
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVolume + diff * progress));
      if (progress >= 1) {
        this.clearFade();
        onComplete?.();
      }
    }, stepMs);
  }

  public async tryAutoStart(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    if (this.isPlaying) return !this.isMuted;

    this.isPlaying = true;
    this.isMuted = false;
    audio.muted = false;
    audio.volume = 0;

    try {
      await audio.play();
      if (!this.isMuted) {
        this.fadeTo(this.targetVolume, 1600);
      }
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public start(): void {
    const audio = this.ensureAudio();
    if (!audio) return;

    if (this.isPlaying) {
      this.setMuted(false);
      return;
    }

    this.isPlaying = true;
    this.isMuted = false;
    audio.muted = false;
    audio.volume = 0;

    void audio
      .play()
      .then(() => {
        if (!this.isMuted) {
          this.fadeTo(this.targetVolume, 1600);
        }
      })
      .catch(() => {
        this.isPlaying = false;
      });
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    const audio = this.audio;
    if (!audio) return;

    if (muted) {
      this.fadeTo(0, 400, () => {
        if (this.isMuted && this.audio) {
          this.audio.muted = true;
        }
      });
    } else {
      audio.muted = false;
      if (audio.paused && this.isPlaying) {
        void audio.play().catch(() => {});
      }
      this.fadeTo(this.targetVolume, 500);
    }
  }

  public toggle(): boolean {
    if (!this.isPlaying) {
      this.isMuted = false;
      this.start();
      return true;
    }
    this.setMuted(!this.isMuted);
    return !this.isMuted;
  }

  public getIsAudible(): boolean {
    return this.isPlaying && !this.isMuted;
  }

  public dispose(): void {
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientWeddingAudio();
