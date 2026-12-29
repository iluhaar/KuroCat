import type { Fishing2DHook, Fishing2DPose, Fishing2DRenderContext, KuroCatEngine } from '../catEngine';
import { WheelRunAudio } from './wheelAudio';

export interface WheelStage2DHooks {
  isSoundMuted(): boolean;
  getSoundVolume(): number;
}

/**
 * 2D exclusive wheel. The engine still draws the body. This stage draws the
 * wheel around it and the running paws, because Fishing2DPose cannot move the
 * body into a wheel by itself.
 */
export class WheelStage2D {
  private active = false;
  private stride = 0;
  private readonly audio = new WheelRunAudio();

  public constructor(
    private readonly engine: KuroCatEngine,
    private readonly hooks: WheelStage2DHooks,
  ) {}

  public start(): void {
    if (this.active) return;
    this.active = true;
    this.stride = 0;
    const hook: Fishing2DHook = {
      catOffsetY: -18,
      step: (dt) => this.stepPose(dt),
      drawBackground: (rc) => this.drawWheel(rc, false),
      drawForeground: (rc) => {
        this.drawRunningPaws(rc);
        this.drawWheel(rc, true);
      },
    };
    this.engine.setFishing2DHook(hook);
    try {
      this.audio.start();
    } catch {
      // A blocked audio context must not keep the cat off the wheel.
    }
  }

  public stop(): void {
    if (!this.active) return;
    this.active = false;
    this.audio.stop();
    this.engine.setFishing2DHook(null);
  }

  public dispose(): void {
    this.stop();
  }

  public isActive(): boolean {
    return this.active;
  }

  private stepPose(dt: number): Fishing2DPose {
    this.stride += Math.min(0.05, Math.max(0.001, dt)) * 7.4;
    this.audio.sync(this.hooks.isSoundMuted(), this.hooks.getSoundVolume(), this.stride);
    const bob = Math.abs(Math.sin(this.stride)) * -6;
    return {
      headTilt: Math.sin(this.stride * 0.5) * 0.04,
      eyeLookX: 0.05,
      eyeLookY: 0.2,
      happy: true,
      hopY: bob,
      tailBoost: 1.1,
    };
  }

  private drawWheel(rc: Fishing2DRenderContext, front: boolean): void {
    const c = rc.ctx;
    const cx = rc.catCenterX;
    // Background is drawn before the engine's catShiftY translate. Foreground is not.
    const cy = rc.catBaseY - 78 + (front || rc.isDaFeiYu ? 0 : rc.catShiftY);
    const r = 132;
    if (!front) {
      c.strokeStyle = 'rgba(230, 211, 190, 0.9)';
      c.lineWidth = 4;
      c.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16);
        c.lineTo(cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18));
        c.stroke();
      }
      c.fillStyle = '#c4b08a';
      c.beginPath();
      c.arc(cx, cy, 10, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#8d735c';
      c.fillRect(cx - 8, cy + 8, 16, r - 6);
      c.fillRect(cx - 28, cy + r - 4, 56, 8);
    }
    c.save();
    c.translate(cx, cy);
    c.rotate(-this.stride * 0.42);
    c.beginPath();
    c.arc(0, 0, r, front ? -0.55 : 0.55, front ? Math.PI + 0.55 : Math.PI * 2 + 0.55);
    c.strokeStyle = front ? '#efe4d4' : '#d9c4aa';
    c.lineWidth = front ? 14 : 16;
    c.stroke();
    if (!front) {
      c.strokeStyle = '#4a4038';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(0, 0, r - 12, 0, Math.PI * 2);
      c.stroke();
    }
    c.restore();
    if (!front) {
      c.fillStyle = 'rgba(90, 70, 52, 0.35)';
      c.beginPath();
      c.ellipse(cx, rc.catBaseY + rc.catShiftY + 18, 78, 12, 0, 0, Math.PI * 2);
      c.fill();
    }
  }

  private drawRunningPaws(rc: Fishing2DRenderContext): void {
    const sides = ['left', 'right'] as const;
    sides.forEach((side, index) => {
      const shoulder = side === 'left' ? rc.leftShoulder : rc.rightShoulder;
      const phase = this.stride + index * Math.PI;
      const lift = Math.max(0, Math.sin(phase)) * 26;
      const push = Math.cos(phase) * 14;
      const dir = side === 'left' ? -1 : 1;
      const px = shoulder.x + dir * 22 + push;
      const py = shoulder.y + 62 - lift;
      rc.drawArm(side, shoulder.x, shoulder.y, px, py, lift > 8 ? 0.3 : 0);
      const hx = rc.catCenterX + dir * 28 - push * 0.4;
      const hy = rc.catBaseY - 8 - (index === 0 ? lift * 0.45 : Math.max(0, Math.sin(phase + Math.PI)) * 12);
      rc.ctx.fillStyle = 'rgba(74, 56, 44, 0.9)';
      rc.ctx.beginPath();
      rc.ctx.ellipse(hx, hy, 11, 7, 0, 0, Math.PI * 2);
      rc.ctx.fill();
    });
  }
}
