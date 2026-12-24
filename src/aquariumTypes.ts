import anglerUrl from './assets/aquarium/angler.webp';
import arowanaUrl from './assets/aquarium/arowana.webp';
import crabUrl from './assets/aquarium/crab.webp';
import koiUrl from './assets/aquarium/koi.webp';
import lobsterUrl from './assets/aquarium/lobster.webp';
import mantaUrl from './assets/aquarium/manta.webp';
import narwhalUrl from './assets/aquarium/narwhal.webp';
import oarfishUrl from './assets/aquarium/oarfish.webp';
import octopusUrl from './assets/aquarium/octopus.webp';
import pufferUrl from './assets/aquarium/puffer.webp';
import salmonUrl from './assets/aquarium/salmon.webp';
import turtleUrl from './assets/aquarium/turtle.webp';
import type { FishingCatchId, FishingSnapshot, FishingTreatFlavor } from './fishingTypes';

export type AquariumSpeciesId =
  | 'oarfish'
  | 'angler'
  | 'narwhal'
  | 'manta'
  | 'arowana'
  | 'lobster'
  | 'crab'
  | 'turtle'
  | 'koi'
  | 'octopus'
  | 'salmon'
  | 'puffer';

export type AquariumRarity = 'common' | 'rare' | 'epic' | 'legend' | 'mythic';
export type AquariumTimeTheme = 'day' | 'sunset' | 'night';
export type AquariumDockSide = 'left' | 'right';

export interface AquariumSpeciesSpec {
  id: AquariumSpeciesId;
  nameEn: string;
  shortEn: string;
  emoji: string;
  spriteUrl: string;
  rarity: AquariumRarity;
  rarityLabelEn: string;
  rarityColor: string;
  minCm: number;
  maxCm: number;
  treatFlavor: FishingTreatFlavor;
  treatYield: number;
  bioEn: string;
  bubbleColor: string;
  tankWidthPx: number;
  waveFreq: number;
  waveAmpPx: number;
  swimSpeed: number;
  layerMinY: number;
  layerMaxY: number;
  isBottomWalker?: boolean;
}

export const AQUARIUM_MAX_SLOTS = 20;
export const AQUARIUM_STORAGE_KEY = 'kurocat_aquarium_v1';
export const AQUARIUM_CHANNEL_NAME = 'kurocat-aquarium-v1';

export const AQUARIUM_SPECIES: readonly AquariumSpeciesSpec[] = [
  {
    id: 'oarfish',
    nameEn: 'Regal Oarfish',
    shortEn: 'Oarfish',
    emoji: '🐲',
    spriteUrl: oarfishUrl,
    rarity: 'mythic',
    rarityLabelEn: 'Mythic',
    rarityColor: '#fb7185',
    minCm: 180,
    maxCm: 360,
    treatFlavor: 'lobster',
    treatYield: 5,
    bioEn: 'Messenger of the Sea Palace! Iridescent silver ribbon body with crimson plume crest.',
    bubbleColor: '#fda4af',
    tankWidthPx: 148,
    waveFreq: 7.4,
    waveAmpPx: 7.5,
    swimSpeed: 48,
    layerMinY: 0.16,
    layerMaxY: 0.34,
  },
  {
    id: 'angler',
    nameEn: 'Lantern Angler',
    shortEn: 'Angler',
    emoji: '🏮',
    spriteUrl: anglerUrl,
    rarity: 'mythic',
    rarityLabelEn: 'Abyssal',
    rarityColor: '#fbbf24',
    minCm: 24,
    maxCm: 46,
    treatFlavor: 'lobster',
    treatYield: 4,
    bioEn: 'Late-night desk lamp buddy! Deep-sea starry angler carrying a warm glowing crystal lantern.',
    bubbleColor: '#fde047',
    tankWidthPx: 102,
    waveFreq: 4.4,
    waveAmpPx: 3.0,
    swimSpeed: 34,
    layerMinY: 0.54,
    layerMaxY: 0.74,
  },
  {
    id: 'narwhal',
    nameEn: 'Aurora Narwhal',
    shortEn: 'Narwhal',
    emoji: '🦄',
    spriteUrl: narwhalUrl,
    rarity: 'mythic',
    rarityLabelEn: 'Abyssal',
    rarityColor: '#67e8f9',
    minCm: 95,
    maxCm: 175,
    treatFlavor: 'salmon',
    treatYield: 4,
    bioEn: 'Unicorn of the Arctic sea! Dappled ice-blue whale with an aurora-glowing spiral tusk.',
    bubbleColor: '#a5f3fc',
    tankWidthPx: 134,
    waveFreq: 4.8,
    waveAmpPx: 4.4,
    swimSpeed: 42,
    layerMinY: 0.26,
    layerMaxY: 0.46,
  },
  {
    id: 'manta',
    nameEn: 'Galaxy Manta',
    shortEn: 'Manta',
    emoji: '🌌',
    spriteUrl: mantaUrl,
    rarity: 'legend',
    rarityLabelEn: 'Legend',
    rarityColor: '#a78bfa',
    minCm: 110,
    maxCm: 220,
    treatFlavor: 'lobster',
    treatYield: 3,
    bioEn: 'Gliding through water like a starry night sky—velvet indigo wings dusted with nebula light.',
    bubbleColor: '#c4b5fd',
    tankWidthPx: 128,
    waveFreq: 3.8,
    waveAmpPx: 4.8,
    swimSpeed: 40,
    layerMinY: 0.42,
    layerMaxY: 0.64,
  },
  {
    id: 'arowana',
    nameEn: 'Golden Arowana',
    shortEn: 'Arowana',
    emoji: '🐉',
    spriteUrl: arowanaUrl,
    rarity: 'legend',
    rarityLabelEn: 'Legend',
    rarityColor: '#facc15',
    minCm: 58,
    maxCm: 108,
    treatFlavor: 'lobster',
    treatYield: 3,
    bioEn: 'Lucky guardian of the tank! Gleaming 24K golden scales with twin barbels and crimson-gold tail.',
    bubbleColor: '#fde047',
    tankWidthPx: 128,
    waveFreq: 5.2,
    waveAmpPx: 4.4,
    swimSpeed: 42,
    layerMinY: 0.16,
    layerMaxY: 0.36,
  },
  {
    id: 'lobster',
    nameEn: 'Royal Lobster',
    shortEn: 'Lobster',
    emoji: '🦞',
    spriteUrl: lobsterUrl,
    rarity: 'epic',
    rarityLabelEn: 'Epic',
    rarityColor: '#fb7185',
    minCm: 24,
    maxCm: 46,
    treatFlavor: 'lobster',
    treatYield: 2,
    bioEn: 'Crimson-armored deep-sea champ waving proud claws—great in the tank or traded for lobster treats.',
    bubbleColor: '#fda4af',
    tankWidthPx: 108,
    waveFreq: 4.0,
    waveAmpPx: 2.6,
    swimSpeed: 32,
    layerMinY: 0.62,
    layerMaxY: 0.8,
  },
  {
    id: 'crab',
    nameEn: 'Slacking Crab',
    shortEn: 'Crab',
    emoji: '🦀',
    spriteUrl: crabUrl,
    rarity: 'epic',
    rarityLabelEn: 'Epic',
    rarityColor: '#c084fc',
    minCm: 16,
    maxCm: 28,
    treatFlavor: 'lobster',
    treatYield: 2,
    bioEn: 'Comedic seabed patrol holding a wooden sign to catch you slacking off!',
    bubbleColor: '#fda4af',
    tankWidthPx: 82,
    waveFreq: 0,
    waveAmpPx: 0,
    swimSpeed: 24,
    layerMinY: 0.84,
    layerMaxY: 0.88,
    isBottomWalker: true,
  },
  {
    id: 'turtle',
    nameEn: 'Mini Sea Turtle',
    shortEn: 'Turtle',
    emoji: '🐢',
    spriteUrl: turtleUrl,
    rarity: 'rare',
    rarityLabelEn: 'Rare',
    rarityColor: '#60a5fa',
    minCm: 18,
    maxCm: 34,
    treatFlavor: 'chicken',
    treatYield: 2,
    bioEn: 'Emerald-amber shell and gentle flippers, cruising calmly beside your screen.',
    bubbleColor: '#86efac',
    tankWidthPx: 100,
    waveFreq: 3.4,
    waveAmpPx: 2.6,
    swimSpeed: 32,
    layerMinY: 0.36,
    layerMaxY: 0.66,
  },
  {
    id: 'koi',
    nameEn: 'Lucky Koi',
    shortEn: 'Koi',
    emoji: '🎏',
    spriteUrl: koiUrl,
    rarity: 'rare',
    rarityLabelEn: 'Rare',
    rarityColor: '#fb923c',
    minCm: 22,
    maxCm: 48,
    treatFlavor: 'salmon',
    treatYield: 2,
    bioEn: 'Flowing pearl-white and vermilion Kohaku butterfly koi bringing calm luck to your desk.',
    bubbleColor: '#fed7aa',
    tankWidthPx: 112,
    waveFreq: 5.0,
    waveAmpPx: 4.0,
    swimSpeed: 38,
    layerMinY: 0.22,
    layerMaxY: 0.54,
  },
  {
    id: 'octopus',
    nameEn: 'Baby Octopus',
    shortEn: 'Octopus',
    emoji: '🐙',
    spriteUrl: octopusUrl,
    rarity: 'rare',
    rarityLabelEn: 'Rare',
    rarityColor: '#f472b6',
    minCm: 14,
    maxCm: 28,
    treatFlavor: 'salmon',
    treatYield: 2,
    bioEn: 'Chubby coral-rose baby octopus drifting gently with eight wiggly tentacles.',
    bubbleColor: '#fbcfe8',
    tankWidthPx: 88,
    waveFreq: 4.2,
    waveAmpPx: 3.6,
    swimSpeed: 32,
    layerMinY: 0.38,
    layerMaxY: 0.7,
  },
  {
    id: 'salmon',
    nameEn: 'King Salmon',
    shortEn: 'Salmon',
    emoji: '🍣',
    spriteUrl: salmonUrl,
    rarity: 'common',
    rarityLabelEn: 'Common',
    rarityColor: '#86efac',
    minCm: 32,
    maxCm: 68,
    treatFlavor: 'salmon',
    treatYield: 1,
    bioEn: 'Classic sleek silver-turquoise King Salmon with a coral stripe—favorite source of salmon treats!',
    bubbleColor: '#bae6fd',
    tankWidthPx: 106,
    waveFreq: 5.4,
    waveAmpPx: 3.6,
    swimSpeed: 42,
    layerMinY: 0.24,
    layerMaxY: 0.58,
  },
  {
    id: 'puffer',
    nameEn: 'Honey Puffer',
    shortEn: 'Puffer',
    emoji: '🐡',
    spriteUrl: pufferUrl,
    rarity: 'common',
    rarityLabelEn: 'Common',
    rarityColor: '#86efac',
    minCm: 14,
    maxCm: 24,
    treatFlavor: 'chicken',
    treatYield: 1,
    bioEn: 'Round honey-spotted cutie with rosy cheeks—poke it to watch it puff up!',
    bubbleColor: '#fef08a',
    tankWidthPx: 80,
    waveFreq: 4.5,
    waveAmpPx: 2.2,
    swimSpeed: 30,
    layerMinY: 0.34,
    layerMaxY: 0.68,
  },
];

export const AQUARIUM_SPECIES_MAP: Record<AquariumSpeciesId, AquariumSpeciesSpec> = AQUARIUM_SPECIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AquariumSpeciesId, AquariumSpeciesSpec>,
);

export function isLiveAquariumSpeciesId(id: string): id is AquariumSpeciesId {
  return Object.prototype.hasOwnProperty.call(AQUARIUM_SPECIES_MAP, id);
}

/**
 * Zero-extra-asset localized wooden sign text for the Slacking Crab (`crab.webp` has a blank board).
 */
export function getCrabSignText(locale: string): string {
  return (locale || '').toLowerCase().startsWith('uk') ? 'СПІЙМАНО!' : 'NO SLACKING!';
}

/**
 * Draws crisp localized ink text onto the blank wooden sign of `crab.webp` in the sprite's
 * unmirrored local coordinate frame centered at `(0, 0)` with size `(rw, rh)`.
 * Uses zero extra images and zero extra offscreen memory!
 */
export function drawCrabSignText(
  ctx: CanvasRenderingContext2D,
  rw: number,
  rh: number,
  locale: string,
): void {
  const text = getCrabSignText(locale);
  const signCx = -0.006 * rw;
  const signCy = -0.337 * rh;
  const maxWidth = 0.44 * rw;
  const fontPx = Math.max(7, Math.min(rh * 0.095, rw * 0.088));

  ctx.save();
  ctx.translate(signCx, signCy);
  ctx.rotate(-0.0604); // Exact -3.46 deg tilt of the painted wooden board
  ctx.font = `800 ${fontPx.toFixed(1)}px "Segoe UI", "Noto Sans", "Liberation Sans", "DejaVu Sans", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#8b1e16';
  ctx.fillText(text, 0, 0.5, maxWidth);
  ctx.restore();
}

export interface AquariumFishEntry {
  uid: string;
  speciesId: AquariumSpeciesId;
  cm: number;
  quality: 0 | 1 | 2 | 3;
  caughtAt: string;
  /** Duplicate copies of this species (not duplicated in water, shown clearly in UI!) */
  extraCount: number;
}

export interface AquariumState {
  enabled: boolean;
  maxSlots: number;
  showLabels: boolean;
  showCrownDecor: boolean;
  autoExchangeDuplicates: boolean;
  docked: boolean;
  dockSide: AquariumDockSide;
  /** User-adjusted proportional size multiplier (default 1.0, range 0.62..1.65). */
  userScale: number;
  tankFish: AquariumFishEntry[];
  seededLegacy: boolean;
}

export interface AquariumCatchEventPayload {
  speciesId: AquariumSpeciesId;
  cm: number;
  quality: 0 | 1 | 2 | 3;
  isNew: boolean;
  fromSide?: AquariumDockSide;
  justUpgraded?: boolean;
  isDuplicate?: boolean;
}

export const DEFAULT_AQUARIUM_STATE: AquariumState = {
  enabled: true,
  maxSlots: AQUARIUM_MAX_SLOTS,
  showLabels: true,
  showCrownDecor: true,
  autoExchangeDuplicates: false,
  docked: true,
  dockSide: 'right',
  userScale: 1.0,
  tankFish: [],
  seededLegacy: false,
};

export function resolveAquariumThemeByClock(now = new Date()): AquariumTimeTheme {
  const mins = now.getHours() * 60 + now.getMinutes();
  if (mins >= 6 * 60 && mins < 17 * 60) return 'day';
  if (mins >= 17 * 60 && mins < 19 * 60 + 30) return 'sunset';
  return 'night';
}

export function calcAquariumTreatYield(
  speciesId: AquariumSpeciesId,
  quality: number,
): { flavor: FishingTreatFlavor; count: number } {
  const spec = AQUARIUM_SPECIES_MAP[speciesId];
  return {
    flavor: spec.treatFlavor,
    count: Math.max(1, spec.treatYield + (quality >= 3 ? 1 : 0)),
  };
}

export function normalizeAquariumState(raw: unknown): AquariumState {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const seen = new Set<AquariumSpeciesId>();
  const fish: AquariumFishEntry[] = [];
  if (Array.isArray(obj.tankFish)) {
    for (const item of obj.tankFish) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const sid = typeof rec.speciesId === 'string' ? rec.speciesId : '';
      if (!isLiveAquariumSpeciesId(sid) || seen.has(sid)) continue;
      seen.add(sid);
      const spec = AQUARIUM_SPECIES_MAP[sid];
      const rawCm = Number(rec.cm);
      const cm = Number.isFinite(rawCm) && rawCm > 0 ? Math.round(rawCm) : Math.round((spec.minCm + spec.maxCm) * 0.5);
      const rawQ = Math.floor(Number(rec.quality) || 0);
      const quality = (Math.max(0, Math.min(3, rawQ)) as 0 | 1 | 2 | 3);
      const extraCount = Math.max(0, Math.floor(Number(rec.extraCount) || 0));
      const uid =
        typeof rec.uid === 'string' && rec.uid.trim()
          ? rec.uid.trim()
          : `aq-${sid}-${fish.length + 1}`;
      const caughtAt = typeof rec.caughtAt === 'string' && rec.caughtAt.trim() ? rec.caughtAt.trim() : '';
      fish.push({ uid, speciesId: sid, cm, quality, caughtAt, extraCount });
      if (fish.length >= AQUARIUM_MAX_SLOTS) break;
    }
  }
  const rawUserScale = Number(obj.userScale);
  const userScale =
    Number.isFinite(rawUserScale) && rawUserScale > 0
      ? Math.max(0.62, Math.min(1.65, Math.round(rawUserScale * 1000) / 1000))
      : 1.0;
  return {
    enabled: typeof obj.enabled === 'boolean' ? obj.enabled : true,
    maxSlots: AQUARIUM_MAX_SLOTS,
    showLabels: typeof obj.showLabels === 'boolean' ? obj.showLabels : true,
    showCrownDecor: typeof obj.showCrownDecor === 'boolean' ? obj.showCrownDecor : true,
    autoExchangeDuplicates: Boolean(obj.autoExchangeDuplicates),
    docked: typeof obj.docked === 'boolean' ? obj.docked : true,
    dockSide: obj.dockSide === 'left' ? 'left' : 'right',
    userScale,
    tankFish: fish,
    seededLegacy: Boolean(obj.seededLegacy),
  };
}

export function loadAquariumState(): AquariumState {
  try {
    const raw = window.localStorage.getItem(AQUARIUM_STORAGE_KEY);
    if (!raw) return normalizeAquariumState(DEFAULT_AQUARIUM_STATE);
    return normalizeAquariumState(JSON.parse(raw));
  } catch {
    return normalizeAquariumState(DEFAULT_AQUARIUM_STATE);
  }
}

export function saveAquariumState(st: AquariumState): void {
  try {
    window.localStorage.setItem(AQUARIUM_STORAGE_KEY, JSON.stringify(normalizeAquariumState(st)));
  } catch {
    // ignore storage quota errors
  }
}

export function seedAquariumFromFishingSnapshot(st: AquariumState, snap: FishingSnapshot): AquariumState {
  if (st.seededLegacy) return st;
  const next = normalizeAquariumState(st);
  next.seededLegacy = true;
  if (next.tankFish.length > 0) return next;

  const nowStr = new Date().toTimeString().slice(0, 5);
  for (const sid of AQUARIUM_SPECIES.map((s) => s.id)) {
    const cnt = Math.max(0, Math.floor(Number(snap.dexCounts?.[sid as FishingCatchId] ?? 0) || 0));
    if (cnt > 0 && next.tankFish.length < next.maxSlots) {
      const spec = AQUARIUM_SPECIES_MAP[sid];
      next.tankFish.push({
        uid: `aq-${sid}-${Date.now()}`,
        speciesId: sid,
        cm: Math.round((spec.minCm + spec.maxCm) * 0.55),
        quality: cnt >= 5 ? 2 : cnt >= 2 ? 1 : 0,
        caughtAt: nowStr,
        extraCount: 0,
      });
    }
  }
  return next;
}

export interface AddFishToAquariumResult {
  nextState: AquariumState;
  entry: AquariumFishEntry | null;
  wasDuplicate: boolean;
  upgradedRecord: boolean;
  tankFullRejected: boolean;
}

export function addCaughtFishToAquarium(
  st: AquariumState,
  input: { speciesId: AquariumSpeciesId; cm: number; quality: 0 | 1 | 2 | 3 },
): AddFishToAquariumResult {
  const next = normalizeAquariumState(st);
  const existing = next.tankFish.find((f) => f.speciesId === input.speciesId) ?? null;
  if (existing) {
    let upgradedRecord = false;
    if (input.cm > existing.cm) {
      existing.cm = input.cm;
      upgradedRecord = true;
    }
    if (input.quality > existing.quality) {
      existing.quality = input.quality;
      upgradedRecord = true;
    }
    existing.extraCount += 1;
    return { nextState: next, entry: existing, wasDuplicate: true, upgradedRecord, tankFullRejected: false };
  }

  if (next.tankFish.length >= next.maxSlots) {
    return { nextState: next, entry: null, wasDuplicate: false, upgradedRecord: false, tankFullRejected: true };
  }

  const nowStr = new Date().toTimeString().slice(0, 5);
  const entry: AquariumFishEntry = {
    uid: `aq-${input.speciesId}-${Date.now()}-${Math.floor(Math.random() * 999)}`,
    speciesId: input.speciesId,
    cm: input.cm,
    quality: input.quality,
    caughtAt: nowStr,
    extraCount: 0,
  };
  next.tankFish.unshift(entry);
  return { nextState: next, entry, wasDuplicate: false, upgradedRecord: false, tankFullRejected: false };
}
