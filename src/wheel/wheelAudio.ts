/**
 * Quiet wheel whir + paw ticks. No sample files. Respects mute and volume each tick.
 */

export class WheelRunAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private whir: AudioBufferSourceNode | null = null;
  private lastTick = 0;
  private running = false;

  public start(): void {
    this.running = true;
    this.ensure();
  }

  public stop(): void {
    this.running = false;
    this.whir?.stop();
    this.whir = null;
    this.master = null;
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  public sync(muted: boolean, volume: number, stride: number): void {
    if (!this.running) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const gain = muted ? 0 : Math.max(0, Math.min(1, volume)) * 0.16;
    this.master.gain.setTargetAtTime(gain, ctx.currentTime, 0.05);
    if (gain <= 0.001) return;
    const step = Math.floor(stride / Math.PI);
    if (step !== this.lastTick) {
      this.lastTick = step;
      this.tick(ctx, gain);
    }
  }

  private ensure(): AudioContext | null {
    if (!this.running) return null;
    if (this.ctx) return this.ctx;
    try {
      return this.open();
    } catch {
      this.running = false;
      return null;
    }
  }

  private open(): AudioContext | null {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    const ctx = new Ctor();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let v = 0;
    for (let i = 0; i < data.length; i++) {
      v = v * 0.96 + (Math.random() * 2 - 1) * 0.04;
      data[i] = v;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    src.connect(filter);
    filter.connect(master);
    src.start();
    this.ctx = ctx;
    this.master = master;
    this.whir = src;
    void ctx.resume().catch(() => {});
    return ctx;
  }


  private tick(ctx: AudioContext, gain: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 180 + Math.random() * 40;
    env.gain.setValueAtTime(gain * 0.35, ctx.currentTime);
    env.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  }
}
