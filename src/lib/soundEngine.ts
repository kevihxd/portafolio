type ToneType = "sine" | "square" | "sawtooth" | "triangle";

class TacticalSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === "undefined") {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: ToneType,
    volume: number,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) {
      return;
    }

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        startTime + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(920, 0.045, "square", 0.035, 0, 620);
  }

  public playHover(): void {
    this.playTone(1380, 0.025, "sine", 0.014, 0, 1560);
  }

  public playTabSwitch(): void {
    this.playTone(540, 0.05, "triangle", 0.04, 0, 880);
    this.playTone(1120, 0.06, "sine", 0.03, 0.045, 960);
  }

  public playBoot(): void {
    this.playTone(220, 0.14, "sawtooth", 0.035, 0, 440);
    this.playTone(440, 0.14, "triangle", 0.04, 0.09, 880);
    this.playTone(1180, 0.18, "sine", 0.035, 0.2, 1320);
  }

  public playModalOpen(): void {
    this.playTone(680, 0.055, "square", 0.028, 0, 960);
    this.playTone(1040, 0.08, "sine", 0.025, 0.05, 1240);
  }

  public playReboot(): void {
    this.playTone(840, 0.12, "sawtooth", 0.035, 0, 320);
    this.playTone(320, 0.18, "triangle", 0.035, 0.1, 140);
  }
}

export const soundEngine = new TacticalSoundEngine();
