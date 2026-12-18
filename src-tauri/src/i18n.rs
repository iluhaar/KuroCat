use serde_json::Value;
use std::collections::BTreeMap;
use std::sync::OnceLock;

pub const DEFAULT_LOCALE: &str = "en-US";

const RAW_EN_US: &str = include_str!("../../locales/en-US.json");

fn flatten_json(prefix: &str, val: &Value, out: &mut BTreeMap<String, String>) {
    match val {
        Value::Object(map) => {
            for (k, v) in map {
                if k == "_version" {
                    continue;
                }
                let next = if prefix.is_empty() {
                    k.clone()
                } else {
                    format!("{prefix}.{k}")
                };
                flatten_json(&next, v, out);
            }
        }
        Value::String(s) => {
            out.insert(prefix.to_string(), s.clone());
        }
        _ => {}
    }
}

fn parse_catalog(raw: &str) -> BTreeMap<String, String> {
    let val: Value = serde_json::from_str(raw).expect("embedded locale JSON must be valid");
    let mut map = BTreeMap::new();
    flatten_json("", &val, &mut map);
    map
}

fn catalog() -> &'static BTreeMap<String, String> {
    static INSTANCE: OnceLock<BTreeMap<String, String>> = OnceLock::new();
    INSTANCE.get_or_init(|| parse_catalog(RAW_EN_US))
}

fn ukrainian_catalog() -> &'static BTreeMap<String, String> {
    static INSTANCE: OnceLock<BTreeMap<String, String>> = OnceLock::new();
    INSTANCE.get_or_init(|| parse_catalog(include_str!("../../locales/uk-UA.json")))
}

pub fn resolve_locale_tag(raw: &str) -> &'static str {
    if raw.trim().split(['-', '_']).next().unwrap_or_default().eq_ignore_ascii_case("uk") {
        "uk-UA"
    } else {
        DEFAULT_LOCALE
    }
}

/// Normalize persisted settings, including legacy `"auto"` and translated locale values.
pub fn normalize_language_setting(raw: &str) -> String {
    resolve_locale_tag(raw).to_string()
}

pub fn effective_locale(setting: &str) -> &'static str {
    resolve_locale_tag(setting)
}

pub fn t(locale: &str, key: &str) -> String {
    if effective_locale(locale) == "uk-UA" {
        if let Some(value) = ukrainian_catalog().get(key) {
            return value.clone();
        }
    }
    catalog()
        .get(key)
        .cloned()
        .unwrap_or_else(|| key.to_string())
}

pub fn tf(locale: &str, key: &str, vars: &[(&str, String)]) -> String {
    let mut text = t(locale, key);
    for (name, value) in vars {
        text = text.replace(&format!("{{{name}}}"), value);
    }
    text
}

pub fn platform_click_through_key() -> &'static str {
    if cfg!(target_os = "macos") {
        "tray.click_through_macos"
    } else {
        "tray.click_through_windows"
    }
}

pub fn platform_hover_fade_ctrl_key() -> &'static str {
    if cfg!(target_os = "macos") {
        "tray.hover_fade_ctrl_macos"
    } else {
        "tray.hover_fade_ctrl_windows"
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn unsupported_locales_resolve_to_english() {
        for raw in [
            "", "auto", "zh-CN", "zh_TW", "ja-JP", "es-ES", "en-GB", "fr-FR",
        ] {
            assert_eq!(resolve_locale_tag(raw), DEFAULT_LOCALE);
            assert_eq!(normalize_language_setting(raw), DEFAULT_LOCALE);
            assert_eq!(effective_locale(raw), DEFAULT_LOCALE);
        }
    }

    #[test]
    fn ukrainian_settings_and_tray_labels() {
        for raw in ["uk", "uk-UA", "UK_ua"] {
            assert_eq!(normalize_language_setting(raw), "uk-UA");
            assert_eq!(t(raw, "tray.open_menu"), "Відкрити налаштування");
        }
        assert_eq!(tf("uk-UA", "tray.check_update", &[("ver", "1".into())]), "Перевірити оновлення (v1)");
    }

    #[test]
    fn english_catalog_is_the_fallback() {
        let english = catalog();
        assert!(english.len() >= 80, "expected full desktop catalog");
        assert_eq!(
            t("zh-CN", "tray.tooltip"),
            t(DEFAULT_LOCALE, "tray.tooltip")
        );
        assert_eq!(t("auto", "missing.key"), "missing.key");
    }

    #[test]
    fn translation_formatting_replaces_placeholders() {
        let rendered = tf("auto", "tray.check_update", &[("ver", "5.2.5".to_string())]);
        assert!(rendered.contains("5.2.5"));
        assert!(!rendered.contains("{ver}"));
    }
}
