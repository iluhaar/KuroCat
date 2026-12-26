import type { CatSkinConfig } from '../catSkins';

export const castIds = ['black', 'siamese', 'ragdoll', 'orange-tabby', 'calico', 'tuxedo'] as const;
export type CastId = (typeof castIds)[number];
export const castContact = .72;
export const castDuration = 5;

// Семьон has no own performance. Reuse the orange-tabby film so every switch among
// Люцик, Мія, and Семьон plays the same walk-in and yowl.
const filmedCastAliases: Record<string, CastId> = {
  semyon: 'orange-tabby',
};

export function filmedCastId(skin: CatSkinConfig | null | undefined): CastId | null {
  if (skin?.builtin !== true) return null;
  return filmedCastAliases[skin.id] ?? castIds.find((id) => id === skin.id) ?? null;
}

export function isCastSkin(skin: CatSkinConfig | null | undefined): skin is CatSkinConfig {
  return filmedCastId(skin) !== null;
}
