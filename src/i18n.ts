import enUS from '../locales/en-US.json';

export type ShippedLocale = 'en-US';
export const SHIPPED_LOCALES: readonly ShippedLocale[] = ['en-US'];
const catalog: Record<string, string> = {};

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

flatten('', enUS, catalog);

// English is loaded synchronously and never changes. Keep the subscription
// interface for components that register and dispose locale callbacks.
export function onLocaleChange(_cb: (locale: ShippedLocale) => void): () => void {
  return () => {};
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

export function setActiveLocale(_setting?: string | null, _backendResolved?: string | null): ShippedLocale {
  if (typeof document !== 'undefined') document.documentElement.lang = 'en-US';
  return 'en-US';
}

export async function setActiveLocaleAsync(
  setting?: string | null,
  backendResolved?: string | null,
): Promise<ShippedLocale> {
  return setActiveLocale(setting, backendResolved);
}

export function getActiveLocale(): ShippedLocale {
  return 'en-US';
}

export function t(key: string, vars?: Record<string, string | number>): string {
  const raw = catalog[key] ?? key;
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
    const localized = catalog[key];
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
