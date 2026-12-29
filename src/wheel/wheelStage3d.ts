import * as THREE from 'three';
import type { KuroCatEngine3D } from '../catEngine3d';
import { mix, TaperTube3D } from '../keyboard3d';
import { WheelRunAudio } from './wheelAudio';

interface SpringLike {
  x: number;
  v: number;
}

interface WheelArm {
  s: -1 | 1;
  limb: {
    update(point: (t: number, out: THREE.Vector3) => void, radius: (t: number) => number): void;
  };
  paw: THREE.Mesh;
  shoulder: THREE.Vector3;
  c1: THREE.Vector3;
  c2: THREE.Vector3;
  hand: THREE.Vector3;
}

interface WheelInternals {
  scene: THREE.Scene;
  catRoot: THREE.Group & { scale: THREE.Vector3 };
  homePos: THREE.Vector3;
  camAnchor: THREE.Vector3;
  desk: { deskGroup: THREE.Group };
  bend: { x: number; z: number; squash: number; bellySwell: number };
  headRot: { pitch: number; yaw: number; roll: number };
  arms: WheelArm[];
  hindPaws: Array<{ mesh: THREE.Mesh }>;
  tailPhase: number;
  orbitAzimuthTarget: number;
  orbitElevTarget: number;
  sOrbitAz?: SpringLike;
  sOrbitEl?: SpringLike;
  renderScale: number;
  lastCamKey: string;
  lastInput: number;
  elapsed: number;
  attachLocal(local: THREE.Vector3, out: THREE.Vector3): THREE.Vector3;
  deformCatBody(): void;
  placeHeadAndCollar(): void;
  catShadow?: THREE.Mesh;
  tailLimb?: { fill: { mesh: { visible: boolean } }; caps: Array<{ visible: boolean }> };
  wakeRendering?: () => void;
}

export interface WheelStageHooks {
  isSoundMuted(): boolean;
  getSoundVolume(): number;
}

const WHEEL_CENTER = new THREE.Vector3(0.02, 1.06, 0.08);
const WHEEL_R = 1.14;
const INNER_R = 0.98;
const RUN_SCALE = 0.44;
const TRACK_Y = WHEEL_CENTER.y - INNER_R + 0.05;
const CAT_Y = TRACK_Y + 0.3;

/**
 * Exclusive 3D cat wheel. Poses the live seated cat after the engine update,
 * the same way the piano stage does. Does not edit catEngine3d.ts.
 */
export class WheelStage3D {
  private readonly intern: WheelInternals;
  private readonly audio = new WheelRunAudio();
  private readonly root = new THREE.Group();
  private readonly wheel = new THREE.Group();
  private readonly spinner = new THREE.Group();
  private readonly hindLegs: Array<{
    side: -1 | 1;
    tube: TaperTube3D;
    paw: THREE.Mesh;
    shoulder: THREE.Vector3;
    c1: THREE.Vector3;
    c2: THREE.Vector3;
    hand: THREE.Vector3;
  }> = [];
  private readonly shoulderLocal = new THREE.Vector3();
  private readonly off1 = new THREE.Vector3();
  private readonly off2 = new THREE.Vector3();
  private active = false;
  private stride = 0;
  private savedCam = new THREE.Vector3();
  private savedAz = 0;
  private savedEl = 0;
  private savedScale = 1;
  private savedBodyScale = 0.9;

  public constructor(
    private readonly engine: KuroCatEngine3D,
    private readonly hooks: WheelStageHooks,
  ) {
    this.intern = engine as unknown as WheelInternals;
    this.buildWheel();
    this.root.add(this.wheel);
    this.root.visible = false;
    this.intern.scene.add(this.root);
    this.buildHindLegs();
  }

  public start(): void {
    if (this.active) return;
    this.active = true;
    this.stride = 0;
    this.savedCam.copy(this.intern.camAnchor);
    this.savedAz = this.intern.orbitAzimuthTarget;
    this.savedEl = this.intern.orbitElevTarget;
    this.savedScale = this.intern.renderScale;
    this.savedBodyScale = this.intern.catRoot.scale.x || 0.9;
    this.intern.camAnchor.set(0.02, 0.95, 0.08);
    this.intern.orbitAzimuthTarget = 90;
    this.intern.orbitElevTarget = 10;
    this.intern.renderScale = 0.78;
    if (this.intern.sOrbitAz) {
      this.intern.sOrbitAz.x = 90;
      this.intern.sOrbitAz.v = 0;
    }
    if (this.intern.sOrbitEl) {
      this.intern.sOrbitEl.x = 10;
      this.intern.sOrbitEl.v = 0;
    }
    this.intern.lastCamKey = '';
    this.root.visible = true;
    for (const leg of this.hindLegs) {
      leg.tube.mesh.visible = true;
      leg.paw.visible = true;
    }
    try {
      this.audio.start();
    } catch {
      // A blocked audio context must not keep the cat off the wheel.
    }
    this.engine.setExternalRenderHook((dt) => this.step(dt));
    this.intern.wakeRendering?.();
  }

  public stop(handoff = false): void {
    if (!this.active) return;
    this.active = false;
    this.audio.stop();
    this.engine.setExternalRenderHook(null);
    this.root.visible = false;
    for (const leg of this.hindLegs) {
      leg.tube.mesh.visible = false;
      leg.paw.visible = false;
    }
    this.setTailVisible(true);
    for (const hp of this.intern.hindPaws) hp.mesh.visible = true;
    if (this.intern.catShadow) this.intern.catShadow.visible = true;
    this.intern.catRoot.rotation.set(0, 0, 0);
    this.intern.catRoot.scale.setScalar(this.savedBodyScale);
    this.intern.catRoot.position.copy(this.intern.homePos);
    this.intern.camAnchor.copy(this.savedCam);
    this.intern.orbitAzimuthTarget = this.savedAz;
    this.intern.orbitElevTarget = this.savedEl;
    this.intern.renderScale = this.savedScale;
    this.intern.lastCamKey = '';
    if (!handoff) {
      this.intern.desk.deskGroup.visible = true;
      this.intern.desk.deskGroup.position.y = 0;
    }
    this.intern.wakeRendering?.();
  }

  public dispose(): void {
    this.stop(false);
    this.intern.scene.remove(this.root);
    this.root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose?.();
      const mat = mesh.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat?.dispose?.();
    });
    for (const leg of this.hindLegs) {
      this.intern.scene.remove(leg.tube.mesh);
      this.intern.scene.remove(leg.paw);
      leg.tube.mesh.geometry.dispose();
    }
  }

  public isActive(): boolean {
    return this.active;
  }

  public step(dt: number): void {
    if (!this.active) return;
    const safeDt = Math.min(0.05, Math.max(0.001, dt));
    this.stride += safeDt * 7.4;
    this.intern.desk.deskGroup.visible = false;
    this.intern.desk.deskGroup.position.y = -2.4;
    this.intern.lastInput = this.intern.elapsed;
    if (this.intern.catShadow) this.intern.catShadow.visible = false;
    for (const hp of this.intern.hindPaws) hp.mesh.visible = false;

    this.intern.bend.x = 0;
    this.intern.bend.z = 0;
    this.intern.bend.squash = 0;
    this.intern.bend.bellySwell = 0;
    this.intern.headRot.pitch = 0.12;
    this.intern.headRot.yaw = 0;
    this.intern.headRot.roll = 0;
    this.intern.deformCatBody();
    this.intern.placeHeadAndCollar();
    this.setTailVisible(false);

    this.intern.catRoot.scale.setScalar(RUN_SCALE);
    this.intern.catRoot.position.set(WHEEL_CENTER.x, CAT_Y, WHEEL_CENTER.z - 0.08);
    // Lean into the run. Face stays along the track, not down into the rim or at the camera.
    this.intern.catRoot.rotation.set(0.72, 0, 0);
    this.intern.catRoot.updateMatrix();
    this.intern.catRoot.updateMatrixWorld(false);
    this.intern.orbitAzimuthTarget = 90;
    this.intern.orbitElevTarget = 10;

    this.spinner.rotation.z = -this.stride * 0.42;
    this.intern.tailPhase = (this.intern.tailPhase + safeDt * 3.2) % (Math.PI * 200);

    const rootZ = this.intern.catRoot.position.z;
    for (const arm of this.intern.arms) {
      const phase = this.stride + (arm.s > 0 ? 0 : Math.PI);
      const lift = Math.max(0, Math.sin(phase)) * 0.07;
      const push = Math.cos(phase) * 0.045;
      this.shoulderLocal.set(arm.s * 0.06, 1.05, 0.08);
      this.intern.attachLocal(this.shoulderLocal, arm.shoulder);
      arm.hand.set(WHEEL_CENTER.x + arm.s * 0.012, TRACK_Y + lift, rootZ + 0.3 + push);
      this.off1.set(0, -0.04, 0.01);
      this.off2.set(arm.s * 0.01, -0.02, 0.01);
      arm.c1.copy(arm.shoulder).lerp(arm.hand, 0.38).add(this.off1);
      arm.c2.copy(arm.shoulder).lerp(arm.hand, 0.72).add(this.off2);
      const evalArm = (u: number, out: THREE.Vector3): void => {
        const m = 1 - u;
        const m2 = m * m;
        const u2 = u * u;
        out.set(
          m2 * m * arm.shoulder.x + 3 * m2 * u * arm.c1.x + 3 * m * u2 * arm.c2.x + u2 * u * arm.hand.x,
          m2 * m * arm.shoulder.y + 3 * m2 * u * arm.c1.y + 3 * m * u2 * arm.c2.y + u2 * u * arm.hand.y,
          m2 * m * arm.shoulder.z + 3 * m2 * u * arm.c1.z + 3 * m * u2 * arm.c2.z + u2 * u * arm.hand.z,
        );
      };
      arm.limb.update(evalArm, (u) => mix(0.055, 0.038, u));
      arm.paw.position.copy(arm.hand);
      arm.paw.scale.set(0.07, 0.04, 0.06);
      arm.paw.rotation.set(0.35, 0, 0);
      arm.paw.visible = true;
    }

    for (const leg of this.hindLegs) {
      const phase = this.stride + (leg.side > 0 ? Math.PI : 0);
      const lift = Math.max(0, Math.sin(phase)) * 0.07;
      const push = Math.cos(phase) * 0.045;
      this.shoulderLocal.set(leg.side * 0.07, 0.42, 0.04);
      this.intern.attachLocal(this.shoulderLocal, leg.shoulder);
      leg.hand.set(WHEEL_CENTER.x + leg.side * 0.012, TRACK_Y + lift, rootZ + 0.06 + push);
      this.off1.set(0, -0.03, -0.02);
      this.off2.set(0, -0.02, -0.01);
      leg.c1.copy(leg.shoulder).lerp(leg.hand, 0.38).add(this.off1);
      leg.c2.copy(leg.shoulder).lerp(leg.hand, 0.72).add(this.off2);
      leg.tube.update((u, out) => {
        const m = 1 - u;
        const m2 = m * m;
        const u2 = u * u;
        out.set(
          m2 * m * leg.shoulder.x + 3 * m2 * u * leg.c1.x + 3 * m * u2 * leg.c2.x + u2 * u * leg.hand.x,
          m2 * m * leg.shoulder.y + 3 * m2 * u * leg.c1.y + 3 * m * u2 * leg.c2.y + u2 * u * leg.hand.y,
          m2 * m * leg.shoulder.z + 3 * m2 * u * leg.c1.z + 3 * m * u2 * leg.c2.z + u2 * u * leg.hand.z,
        );
      }, (u) => mix(0.05, 0.036, u));
      leg.paw.position.copy(leg.hand);
      leg.paw.visible = true;
      leg.tube.mesh.visible = true;
    }

    this.audio.sync(this.hooks.isSoundMuted(), this.hooks.getSoundVolume(), this.stride);
  }

  private buildWheel(): void {
    const group = this.wheel;
    group.position.copy(WHEEL_CENTER);
    // Axle along X, circle in YZ, so a side camera sees the cat in profile.
    group.rotation.y = Math.PI / 2;

    const wood = new THREE.MeshBasicMaterial({ color: '#e6d3be' });
    const track = new THREE.MeshBasicMaterial({ color: '#4a4038' });
    const metal = new THREE.MeshBasicMaterial({ color: '#c4b08a' });
    const standMat = new THREE.MeshBasicMaterial({ color: '#8d735c' });

    const spinner = this.spinner;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R, 0.055, 12, 48), wood);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(INNER_R, 0.028, 8, 40), track);
    spinner.add(rim, inner);
    const treadGeo = new THREE.BoxGeometry(0.04, 0.12, 0.07);
    for (let i = 0; i < 12; i++) {
      const tread = new THREE.Mesh(treadGeo, track);
      const a = (i / 12) * Math.PI * 2;
      tread.position.set(Math.cos(a) * WHEEL_R, Math.sin(a) * WHEEL_R, 0);
      tread.rotation.z = a + Math.PI / 2;
      spinner.add(tread);
    }
    group.add(spinner);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 16), metal);
    hub.rotation.x = Math.PI / 2;
    group.add(hub);

    const spokeGeo = new THREE.BoxGeometry(0.035, WHEEL_R * 1.7, 0.03);
    for (let i = 0; i < 6; i++) {
      const spoke = new THREE.Mesh(spokeGeo, wood);
      spoke.rotation.z = (i / 6) * Math.PI;
      group.add(spoke);
    }

    const footGeo = new THREE.BoxGeometry(0.22, 0.07, 0.16);
    for (const s of [-1, 1]) {
      const foot = new THREE.Mesh(footGeo, standMat);
      foot.position.set(s * (WHEEL_R - 0.08), -WHEEL_R - 0.01, 0);
      group.add(foot);
    }
  }

  private setTailVisible(visible: boolean): void {
    const tail = this.intern.tailLimb;
    if (!tail) return;
    tail.fill.mesh.visible = visible;
    for (const cap of tail.caps) cap.visible = visible;
  }

  private buildHindLegs(): void {
    const sample = this.intern.arms[0] as (WheelArm & {
      limb: { fill: { mesh: THREE.Mesh } };
    }) | undefined;
    const limbRaw = sample?.limb.fill.mesh.material;
    const pawRaw = sample?.paw.material;
    const limbMat = Array.isArray(limbRaw) ? limbRaw[0] : limbRaw;
    const pawMat = Array.isArray(pawRaw) ? pawRaw[0] : pawRaw;
    if (!sample || !limbMat || !pawMat) return;
    for (const side of [-1, 1] as const) {
      const tube = new TaperTube3D(10, 7, limbMat, 6);
      const paw = new THREE.Mesh(sample.paw.geometry, pawMat);
      paw.scale.set(0.07, 0.04, 0.06);
      paw.visible = false;
      tube.mesh.visible = false;
      this.intern.scene.add(tube.mesh, paw);
      this.hindLegs.push({
        side,
        tube,
        paw,
        shoulder: new THREE.Vector3(),
        c1: new THREE.Vector3(),
        c2: new THREE.Vector3(),
        hand: new THREE.Vector3(),
      });
    }
  }
}
