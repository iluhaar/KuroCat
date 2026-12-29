import type { KuroCatEngine } from '../catEngine';
import type { KuroCatEngine3D } from '../catEngine3d';
import { WheelStage2D } from './wheelStage2d';
import { WheelStage3D } from './wheelStage3d';

export interface WheelDesktopCallbacks {
  onExitRequested(): void;
  isSoundMuted(): boolean;
  getSoundVolume(): number;
}

export type WheelControllerKind = '2d' | '3d';

/**
 * Thin exclusive-scene controller. The piano has scores and a hall.
 * The wheel only starts, runs, and stops.
 */
export class DesktopWheelController {
  private readonly stage: WheelStage2D | WheelStage3D;
  private exitBound: (() => void) | null = null;

  public constructor(
    public readonly kind: WheelControllerKind,
    engine: KuroCatEngine | KuroCatEngine3D,
    private readonly exitEl: HTMLButtonElement | null,
    private readonly callbacks: WheelDesktopCallbacks,
  ) {
    const hooks = {
      isSoundMuted: () => this.callbacks.isSoundMuted(),
      getSoundVolume: () => this.callbacks.getSoundVolume(),
    };
    this.stage =
      kind === '3d'
        ? new WheelStage3D(engine as KuroCatEngine3D, hooks)
        : new WheelStage2D(engine as KuroCatEngine, hooks);
  }

  public start(): void {
    if (this.kind === '3d') {
      (this.stage as WheelStage3D).start();
    } else {
      (this.stage as WheelStage2D).start();
    }
    this.showExit(true);
  }

  public stop(handoff = false): void {
    this.showExit(false);
    if (this.kind === '3d') (this.stage as WheelStage3D).stop(handoff);
    else (this.stage as WheelStage2D).stop();
  }

  public dispose(): void {
    this.showExit(false);
    this.stage.dispose();
  }

  public isActive(): boolean {
    return this.stage.isActive();
  }

  private showExit(on: boolean): void {
    const el = this.exitEl;
    if (!el) return;
    el.classList.toggle('hidden', !on);
    if (this.exitBound) {
      el.removeEventListener('click', this.exitBound);
      this.exitBound = null;
    }
    if (!on) return;
    this.exitBound = () => this.callbacks.onExitRequested();
    el.addEventListener('click', this.exitBound);
  }
}
