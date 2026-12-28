// Theme and language pickers.
import { useEffect, useState } from "react";
import { applyTheme, getTheme, setTheme, getLang, type ThemeMode } from "@/lib/storage";
import { t, AVAILABLE_LANGS, switchLang } from "@/lib/i18n";

export function Look({ onLang, className = "" }: { onLang: () => void; className?: string }) {
  const [theme, setTh] = useState<ThemeMode>("auto");
  const [lang, setLg] = useState("en");
  useEffect(() => { getTheme().then(setTh); getLang().then(setLg); }, []);
  return (
    <>
      <select className={className} aria-label={t("theme")} value={theme}
        onChange={(e) => { const m = e.target.value as ThemeMode; setTh(m); setTheme(m); applyTheme(m); }}>
        <option value="auto">Auto</option>
        <option value="light">{t("light")}</option>
        <option value="dark">{t("dark")}</option>
      </select>
      <select className={className} aria-label={t("language")} value={lang}
        onChange={async (e) => { setLg(e.target.value); await switchLang(e.target.value); onLang(); }}>
        {AVAILABLE_LANGS.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
      </select>
    </>
  );
}
