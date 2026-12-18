import enUS from '../locales/en-US.json' with { type: 'json' };
import ukUA from '../locales/uk-UA.json' with { type: 'json' };

export const SHIPPED_LOCALES = ['en-US', 'uk-UA'] as const;
export type ShippedLocale = typeof SHIPPED_LOCALES[number];
const catalogs: Record<ShippedLocale, Record<string, string>> = { 'en-US': {}, 'uk-UA': {} };
let activeLocale: ShippedLocale = 'en-US';
const listeners = new Set<(locale: ShippedLocale) => void>();

function flatten(prefix: string, obj: Record<string, unknown>, out: Record<string, string>): void {
  for (const [k, v] of Object.entries(obj)) {
    if (k === '_version') continue;
    const next = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') {
      out[next] = v;
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      flatten(next, v as Record<string, unknown>, out);
    }
  }
}

flatten('', enUS, catalogs['en-US']);
flatten('', ukUA, catalogs['uk-UA']);

export function onLocaleChange(cb: (locale: ShippedLocale) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const onLocaleLoaded = onLocaleChange;

export function localeDirection(_locale: ShippedLocale): 'ltr' {
  return 'ltr';
}

export function isMacPlatform(): boolean {
  return typeof navigator !== 'undefined' && /Mac/i.test(navigator.platform || navigator.userAgent);
}

export function isWindowsPlatform(): boolean {
  return typeof navigator !== 'undefined' && /Win/i.test(navigator.platform || navigator.userAgent);
}

export function resolveLocale(raw?: string | null): ShippedLocale {
  return /^uk(?:[-_]|$)/i.test(raw?.trim() ?? '') ? 'uk-UA' : 'en-US';
}

export function setActiveLocale(setting?: string | null, backendResolved?: string | null): ShippedLocale {
  const next = resolveLocale(!setting || setting === 'auto' ? backendResolved : setting);
  if (typeof document !== 'undefined') document.documentElement.lang = next;
  if (activeLocale !== next) {
    activeLocale = next;
    listeners.forEach(cb => cb(next));
  }
  return next;
}

export async function setActiveLocaleAsync(
  setting?: string | null,
  backendResolved?: string | null,
): Promise<ShippedLocale> {
  return setActiveLocale(setting, backendResolved);
}

export function getActiveLocale(): ShippedLocale {
  return activeLocale;
}

export function t(key: string, vars?: Record<string, string | number>): string {
  const raw = catalogs[activeLocale][key] ?? catalogs['en-US'][key] ?? key;
  if (!vars) return raw;
  let out = raw;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
  }
  return out;
}

export function localizeBreedName(id: string, fallbackName: string, builtin?: boolean): string {
  if (builtin !== false) {
    const key = `breeds.${id}`;
    const localized = catalogs[activeLocale][key] ?? catalogs['en-US'][key];
    if (localized) return localized;
  }
  return fallbackName;
}

export function applyDomTranslations(root: Document | HTMLElement = document): void {
  const isMac = isMacPlatform();
  const resolveKey = (rawKey: string) => {
    if (rawKey === 'menu.toggle_lock') {
      return isMac ? 'menu.toggle_lock_macos' : 'menu.toggle_lock_windows';
    }
    if (rawKey === 'menu.hover_fade_ctrl') {
      return isMac ? 'menu.hover_fade_ctrl_macos' : 'menu.hover_fade_ctrl_windows';
    }
    if (rawKey === 'menu.hover_fade_ctrl_title') {
      return isMac ? 'menu.hover_fade_ctrl_title_macos' : 'menu.hover_fade_ctrl_title_windows';
    }
    if (rawKey === 'menu.hover_fade_locked_title') {
      return isMac ? 'menu.hover_fade_locked_title_macos' : 'menu.hover_fade_locked_title_windows';
    }
    return rawKey;
  };

  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const rawKey = el.dataset.i18n;
    if (!rawKey) return;
    el.textContent = t(resolveKey(rawKey));
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-title]').forEach((el) => {
    const rawKey = el.dataset.i18nTitle;
    if (!rawKey) return;
    el.title = t(resolveKey(rawKey));
  });
  root.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach((el) => {
    const rawKey = el.dataset.i18nPlaceholder;
    if (!rawKey) return;
    el.placeholder = t(resolveKey(rawKey));
  });
}
