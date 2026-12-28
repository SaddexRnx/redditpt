// Lightweight i18n. Keys mirror the legacy dictionary so translations
// migrate 1-to-1 in Phase 3. Missing keys fall back to English → key.
import { getLang, setLang, onChange } from "./storage";
import "@/content/legacy/shared.js";

type Shared = { current: string; t(key: string): string; text(value: string): string };
const shared = () => (window as unknown as { RPT_I18N: Shared }).RPT_I18N;

type Dict = Record<string, string>;

const en: Dict = {
  appName: "Reddit Power Toolkit",
  status_active: "Active on this Reddit tab",
  status_notReddit: "Open a Reddit page to use the tools",
  status_notInjected: "Not injected — reload the tab",
  status_injectFail: "Could not inject — check permissions",
  reload_tab: "Reload tab",
  enable_toolkit: "Enable toolkit",
  toolkit_paused: "Toolkit paused",
  open_panel: "Open side panel",
  settings: "Settings",
  analytics: "History",
  general: "General",
  automation: "Automation",
  filters: "Filters",
  keywords: "Keywords",
  user_tags: "User tags",
  rules: "Rules",
  a11y: "Accessibility",
  shortcuts: "Shortcuts",
  collections: "Saved comments",
  danger_zone: "Reset",
  language: "Language",
  theme: "Theme",
  dark: "Dark",
  light: "Light",
  add: "Add",
  remove: "Remove",
  save: "Save",
  reset: "Reset to defaults",
  export: "Export",
  import: "Import",
  export_json: "Export JSON",
  export_csv: "Export CSV",
  clear_all: "Clear all local data",
  footer_privacy: "Everything stays in your browser. No account, no server.",
  auto_open_panel: "Auto-open side panel on first visit to a thread",
  color_authors: "Color-code comment authors",
  onboarding_hint: "Show onboarding tips",
  keywords_hint: "Comma-separated words to highlight in threads",
  tag_user_ph: "username",
  tag_label_ph: "label, for example friend",
  no_rules: "No rules yet.",
  press_key: "Press key…",
  click_change: "Click to change",
  posts_viewed: "Posts viewed",
  comments_read: "Comments read",
  reading_time: "Reading time",
  subreddits: "Subreddits",
  top_subs: "Top subreddits",
  saved_comments: "Saved comments",
  recent_history: "Recent history",
};

// The content script already carries the translations; pages reuse them.
export async function initI18n() {
  shared().current = await getLang();
  onChange((c) => {
    if (c.rpt_lang) shared().current = (c.rpt_lang.newValue as string) || "en";
  });
}
export function t(key: string): string {
  const own = en[key];
  const viaKey = shared().t(key);
  if (viaKey !== key && (shared().current !== "en" || !own)) return viaKey;
  return own ? shared().text(own) : viaKey;
}
export async function switchLang(code: string) {
  shared().current = code;
  await setLang(code);
}

export const AVAILABLE_LANGS: [string, string][] = [
  ["en", "English"], ["es", "Español"], ["fr", "Français"],
  ["de", "Deutsch"], ["pt", "Português"], ["ja", "日本語"], ["zh_CN", "中文"],
];
