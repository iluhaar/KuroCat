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

/// Resolve any locale tag to the only native catalog shipped with KuroCat.
pub fn resolve_locale_tag(_raw: &str) -> &'static str {
    DEFAULT_LOCALE
}

/// Native UI language is fixed to English regardless of the operating system locale.
pub fn detect_system_locale() -> &'static str {
    DEFAULT_LOCALE
}

/// Normalize persisted settings, including legacy `"auto"` and translated locale values.
pub fn normalize_language_setting(_raw: &str) -> String {
    DEFAULT_LOCALE.to_string()
}

/// Resolve any persisted language setting to the only supported native locale.
pub fn effective_locale(_setting: &str) -> &'static str {
    DEFAULT_LOCALE
}

pub fn t(_locale: &str, key: &str) -> String {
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
    fn all_locale_inputs_resolve_to_english() {
        for raw in [
            "", "auto", "zh-CN", "zh_TW", "ja-JP", "es-ES", "en-GB", "fr-FR",
        ] {
            assert_eq!(resolve_locale_tag(raw), DEFAULT_LOCALE);
            assert_eq!(normalize_language_setting(raw), DEFAULT_LOCALE);
            assert_eq!(effective_locale(raw), DEFAULT_LOCALE);
        }
        assert_eq!(detect_system_locale(), DEFAULT_LOCALE);
    }

    #[test]
    fn english_catalog_is_loaded_for_every_setting() {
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
