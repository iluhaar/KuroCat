import type { CatSkinConfig } from '../catSkins';

export const castIds = ['black', 'siamese', 'ragdoll', 'orange-tabby', 'calico', 'tuxedo'] as const;
export type PawCastId = (typeof castIds)[number];
export const filmedIds = [...castIds, 'semyon'] as const;
export type CastId = (typeof filmedIds)[number];
export const castContact = .72;
export const castDuration = 5;

// The tucked-paw strip has one cell per original breed. Семьон reuses the orange-tabby
// recording, recolored, so his paws stay in that cell.
export function tuckedPawId(id: CastId): PawCastId {
  return id === 'semyon' ? 'orange-tabby' : id;
}

// The reused clip is the rounder orange-tabby. Slim it toward Семьон's 3D body (0.72)
// without crushing the head all the way to that factor. Pivot is the seated body center.
export const semyonHandoverSlim = 0.8;
export const semyonHandoverPivot = 520;

export function filmedCastId(skin: CatSkinConfig | null | undefined): CastId | null {
  if (skin?.builtin !== true) return null;
  return filmedIds.find((id) => id === skin.id) ?? null;
}

export function isCastSkin(skin: CatSkinConfig | null | undefined): skin is CatSkinConfig {
  return filmedCastId(skin) !== null;
}
