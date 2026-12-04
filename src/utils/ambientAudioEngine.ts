export type AmbientMode = 'none' | 'rain' | 'warm-pad' | 'alpha-focus';

export const AMBIENT_MODE_LABELS: Record<AmbientMode, string> = {
  none: 'Off',
  rain: 'Soft Rain',
  'warm-pad': 'Warm Pad',
  'alpha-focus': 'Alpha Focus',
};

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private cleanupActiveNodes: (() => void) | null = null;
  private currentMode: AmbientMode = 'none';
  private volume = 0.22;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private stopCurrentNodes() {
    if (this.cleanupActiveNodes) {
      try {
        this.cleanupActiveNodes();
      } catch {
        // ignore audio node cleanup errors
      }
      this.cleanupActiveNodes = null;
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain && this.currentMode !== 'none') {
      const scaled = this.getTargetGain(this.currentMode);
      this.masterGain.gain.setTargetAtTime(scaled, this.ctx.currentTime, 0.12);
    }
  }

  private getTargetGain(mode: AmbientMode): number {
    if (mode === 'none') return 0;
    // Keep synthesized ambient audio gentle so spoken narration remains dominant
    if (mode === 'rain') return this.volume * 0.35;
    if (mode === 'warm-pad') return this.volume * 0.18;
    return this.volume * 0.16;
  }

  public start(mode: AmbientMode, volume?: number) {
    if (typeof volume === 'number') {
      this.volume = Math.max(0, Math.min(1, volume));
    }

    if (mode === 'none') {
      this.stop();
      return;
    }

    if (this.currentMode === mode && this.cleanupActiveNodes) {
      this.setVolume(this.volume);
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopCurrentNodes();
    this.currentMode = mode;

    if (mode === 'rain') {
      this.buildRainGraph(ctx, this.masterGain);
    } else if (mode === 'warm-pad') {
      this.buildWarmPadGraph(ctx, this.masterGain);
    } else if (mode === 'alpha-focus') {
      this.buildAlphaFocusGraph(ctx, this.masterGain);
    }

    const target = this.getTargetGain(mode);
    this.masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.35);
  }

  public stop() {
    this.currentMode = 'none';
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
      const timer = window.setTimeout(() => {
        if (this.currentMode === 'none') {
          this.stopCurrentNodes();
        }
      }, 320);
      const prevCleanup = this.cleanupActiveNodes;
      this.cleanupActiveNodes = () => {
        window.clearTimeout(timer);
        if (prevCleanup) prevCleanup();
      };
    } else {
      this.stopCurrentNodes();
    }
  }

  private buildRainGraph(ctx: AudioContext, destination: AudioNode) {
    // 3-second seamless pink-like noise buffer
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 260;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1850;

    // Gentle breeze modulation on lowpass cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 340;
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);

    noise.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(destination);

    noise.start();
    lfo.start();

    this.cleanupActiveNodes = () => {
      noise.stop();
      lfo.stop();
      noise.disconnect();
      lfo.disconnect();
      lfoGain.disconnect();
      highpass.disconnect();
      lowpass.disconnect();
    };
  }

  private buildWarmPadGraph(ctx: AudioContext, destination: AudioNode) {
    // Soothing Cmaj9 warm chord: C3 (130.81), G3 (196.00), D4 (293.66), E4 (329.63)
    const freqs = [130.81, 196.0, 293.66, 329.63];
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.connect(destination);

    const oscs: OscillatorNode[] = [];
    const gains: GainNode[] = [];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = idx % 2 === 0 ? -4 : 4;

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.36 : 0.2;

      osc.connect(g);
      g.connect(filter);
      osc.start();
      oscs.push(osc);
      gains.push(g);
    });

    // Subtle slow breathing LFO on filter cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.cleanupActiveNodes = () => {
      oscs.forEach((o) => {
        o.stop();
        o.disconnect();
      });
      gains.forEach((g) => g.disconnect());
      lfo.stop();
      lfo.disconnect();
      lfoGain.disconnect();
      filter.disconnect();
    };
  }

  private buildAlphaFocusGraph(ctx: AudioContext, destination: AudioNode) {
    // Warm 144Hz & 154Hz (10Hz gentle alpha relaxation resonance)
    const oscLeft = ctx.createOscillator();
    const oscRight = ctx.createOscillator();
    oscLeft.type = 'sine';
    oscRight.type = 'sine';
    oscLeft.frequency.value = 144;
    oscRight.frequency.value = 154;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const harmonic = ctx.createOscillator();
    harmonic.type = 'sine';
    harmonic.frequency.value = 216;
    const harmGain = ctx.createGain();
    harmGain.gain.value = 0.25;

    oscLeft.connect(filter);
    oscRight.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(destination);

    oscLeft.start();
    oscRight.start();
    harmonic.start();

    this.cleanupActiveNodes = () => {
      oscLeft.stop();
      oscRight.stop();
      harmonic.stop();
      oscLeft.disconnect();
      oscRight.disconnect();
      harmonic.disconnect();
      harmGain.disconnect();
      filter.disconnect();
    };
  }
}

export const ambientAudioEngine = new AmbientAudioEngine();
