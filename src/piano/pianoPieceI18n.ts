import { BUILTIN_PIECE_META, type BuiltinPieceMetaId } from './pianoPieceMeta';

import { resolveLocale, SHIPPED_LOCALES, type ShippedLocale } from '../i18n';

export type PianoLocale = ShippedLocale;
export const PIANO_LOCALES = SHIPPED_LOCALES;
let runtimeLocale: PianoLocale = 'en-US';

export function resolvePianoLocale(raw?: string | null): PianoLocale {
  return raw ? resolveLocale(raw) : runtimeLocale;
}

export function setPianoRuntimeLocale(raw?: string | null): PianoLocale {
  runtimeLocale = resolveLocale(raw);
  return runtimeLocale;
}

export function pianoLocaleDirection(_raw?: string | null): 'rtl' | 'ltr' {
  return 'ltr';
}

export interface LocalizedPieceText {
  title: string;
  composer: string;
}

export const BUILTIN_PIECE_L10N: Record<BuiltinPieceMetaId, LocalizedPieceText> = {
  'fur-elise': { title: 'Für Elise', composer: 'Beethoven · WoO 59 Full Piece' },
  'canon-d': { title: 'Canon in D', composer: 'Pachelbel · 4-Voice Full Piece' },
  'minuet-g': { title: 'Minuet in G', composer: 'Bach · BWV Anh.114 Original Key' },
  'moonlight': { title: 'Moonlight Sonata (1st Mvt)', composer: 'Beethoven · C# Minor Op.27 No.2' },
  'bumblebee': { title: 'Flight of the Bumblebee', composer: 'Rimsky-Korsakov · Full Virtuoso Solo' },
  'clair-de-lune': { title: 'Clair de Lune', composer: 'Debussy · Suite bergamasque L.75 No.3' },
  'gymnopedie-1': { title: 'Gymnopédie No.1', composer: 'Erik Satie · Minimalist Healing Piano' },
  'chopin-nocturne-op9-2': { title: 'Nocturne Op.9 No.2', composer: 'Chopin · E-flat Major Romantic Nocturne' },
  'liebestraum-3': { title: 'Liebestraum No.3', composer: 'Liszt · S.541 in A-flat Major Full Piece' },
  'bach-prelude-c': { title: 'Prelude in C Major', composer: 'Bach · The Well-Tempered Clavier BWV 846' },
  'chopin-waltz-aminor': { title: 'Waltz in A Minor', composer: 'Chopin · B.150 Posthumous Original Key' },
  'hungarian-rhapsody-2': { title: 'Hungarian Rhapsody No.2', composer: 'Liszt · S.244 The Cat Concerto Virtuoso Solo' },
  'turkish-march': { title: 'Turkish March (Rondo Alla Turca)', composer: 'Mozart · Sonata K.331 3rd Mvt Full Piece' },
  'la-campanella': { title: 'La Campanella', composer: 'Liszt · S.141 No.3 Grandes études de Paganini' },
  'moonlight-3rd': { title: 'Moonlight Sonata (3rd Mvt)', composer: 'Beethoven · Op.27 No.2 Presto Agitato' },
  'fantaisie-impromptu': { title: 'Fantaisie-Impromptu', composer: 'Chopin · Op.66 in C# Minor Full Solo' },
  'mountain-king': { title: 'In the Hall of the Mountain King', composer: 'Grieg · Peer Gynt Op.46 Accelerando Solo' },
  'the-entertainer': { title: 'The Entertainer', composer: 'Scott Joplin · Classic Ragtime Piano' },
  'sugar-plum-fairy': { title: 'Dance of the Sugar Plum Fairy', composer: 'Tchaikovsky · The Nutcracker Op.71a Solo' },
  'carol-of-the-bells': { title: 'Carol of the Bells', composer: 'Leontovych · Shchedryk Piano Solo' },
  'hungarian-dance-5': { title: 'Hungarian Dance No.5', composer: 'Brahms · WoO 1 Classic Piano Solo' },
  'minute-waltz': { title: 'Minute Waltz', composer: 'Chopin · Op.64 No.1 Waltz in D-flat Major' },
  'river-flows': { title: 'River Flows in You', composer: 'Yiruma · First Love Original Piano Solo' },
  'merry-christmas': { title: 'Merry Christmas Mr. Lawrence', composer: 'Ryuichi Sakamoto · Original Piano Solo' },
  'night-piano-5': { title: 'Melody of the Night 5', composer: 'Shi Jin · Healing Piano Solo' },
  'juebieshu': { title: 'Farewell Letter (Jue Bie Shu)', composer: 'Deng Yao · Full Piano Solo in F Major' },
  'time-machine': { title: 'Time Machine', composer: 'mj apanay (ft. Aren Park) · Healing Waltz Solo' },
};

export function isBuiltinPieceId(pieceId: string): pieceId is BuiltinPieceMetaId {
  return Object.prototype.hasOwnProperty.call(BUILTIN_PIECE_META, pieceId);
}

export function getLocalizedPieceTitle(
  pieceId: string,
  fallbackTitle: string,
  _locale?: string | null,
): string {
  if (isBuiltinPieceId(pieceId)) return BUILTIN_PIECE_L10N[pieceId].title;
  return fallbackTitle;
}

export function getLocalizedPieceComposer(
  pieceId: string,
  fallbackComposer: string,
  _locale?: string | null,
): string {
  if (isBuiltinPieceId(pieceId)) return BUILTIN_PIECE_L10N[pieceId].composer;
  return fallbackComposer;
}

/**
 * Search English piece metadata plus the saved fallback text and piece ID.
 */
export function getPieceSearchHaystack(
  pieceId: string,
  fallbackTitle: string,
  fallbackComposer: string,
  _locale?: string | null,
): string {
  const parts: string[] = [pieceId, fallbackTitle, fallbackComposer];
  if (isBuiltinPieceId(pieceId)) {
    const entry = BUILTIN_PIECE_L10N[pieceId];
    parts.push(entry.title, entry.composer);
  }
  return parts.join(' ').toLowerCase();
}
