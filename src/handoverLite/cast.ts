import type { CatSkinConfig } from '../catSkins';

export const castIds = ['black', 'siamese', 'ragdoll', 'orange-tabby', 'calico', 'tuxedo'] as const;
export type CastId = (typeof castIds)[number];
export const castContact = .72;
export const castDuration = 5;

// Sprite-sheet order above. Люцик (`black`) and Мія (`tuxedo`) were reskinned, and Семьон
// has no film, so a live switch among them must snap. Otherwise only Мія ↔ Люцик plays the
// original cast film and yowl.
const liveHandoverIds = ['siamese', 'ragdoll', 'orange-tabby', 'calico'] as const;

export function isCastSkin(skin: CatSkinConfig | null | undefined): skin is CatSkinConfig & { id: CastId } {
  return skin?.builtin === true && liveHandoverIds.some(id => id === skin.id);
}
