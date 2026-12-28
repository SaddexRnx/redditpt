// Popup: a map of the thread in the current tab, and the actions for it.
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { FoldVertical, ImageIcon, MessagesSquare, Search, TextQuote } from "lucide-react";
import { getEnabled, setEnabled } from "@/lib/storage";
import { t } from "@/lib/i18n";
import { Toggle } from "@/components/Toggle";
import { Look } from "@/components/Look";

type Info = { thread: boolean; title: string; map: [depth: number, length: number][] };
type State = { kind: "loading" | "elsewhere" | "reload" | "feed" } | { kind: "thread"; info: Info };

const isReddit = (url = "") => /^https?:\/\/([a-z]+\.)?reddit\.com\//.test(url);
const activeTab = async () => (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
const ask = async (msg: object) => {
  const tab = await activeTab();
  return chrome.tabs.sendMessage(tab.id!, msg);
};

export function App() {
  const [on, setOn] = useState(true);
  const [state, setState] = useState<State>({ kind: "loading" });
  const [, redraw] = useState(0);

  const load = useCallback(async () => {
    setOn(await getEnabled());
    const tab = await activeTab();
    if (!isReddit(tab?.url)) return setState({ kind: "elsewhere" });
    try {
      const info: Info = await ask({ type: "rpt:info" });
      setState(info.thread && info.map.length ? { kind: "thread", info } : { kind: "feed" });
    } catch {
      setState({ kind: "reload" }); // the tab was open before the extension was installed
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const run = async (act: string) => { await ask({ type: "rpt:run", act }).catch(() => {}); window.close(); };
  const jump = async (index: number) => { await ask({ type: "rpt:jump", index }).catch(() => {}); window.close(); };
  const reload = async () => { const tab = await activeTab(); await chrome.tabs.reload(tab.id!); window.close(); };
  const here = on && (state.kind === "thread" || state.kind === "feed");

  return (
    <>
      <header className="pop-head">
        <h1>Reddit Power Toolkit</h1>
        <Toggle checked={on} name={t("enable_toolkit")} onChange={(v) => { setOn(v); setEnabled(v); }} />
      </header>

      <main className="pop-map">
        {!on ? <Note title={t("toolkit_paused")} text={t("enable_toolkit_sub")} />
          : state.kind === "thread" ? <ThreadMap info={state.info} onJump={jump} />
          : state.kind === "feed" ? <Note title="No comments on this page" text="Open a thread to see its map here." />
          : state.kind === "reload" ? (
            <Note title={t("status_notInjected")} text={t("reload_prompt")}>
              <button className="rpt-btn-primary" onClick={reload}>{t("reload_tab")}</button>
            </Note>
          ) : state.kind === "elsewhere" ? (
            <Note title={t("status_notReddit")} text="Then this shows a map of the thread you are reading.">
              <button className="rpt-btn-primary" onClick={() => { chrome.tabs.create({ url: "https://www.reddit.com/" }); window.close(); }}>Open Reddit</button>
            </Note>
          ) : <div style={{ height: 230 }} />}
      </main>

      {here && (
        <>
          <div className="pop-open"><button className="rpt-btn-primary flex-1" onClick={() => run("panel")}>{t("open_panel")}</button></div>
          <nav className="pop-list">
            {state.kind === "thread" && (
              <>
                <button onClick={() => run("summary")}><TextQuote />{t("smart_summary")}<kbd>S</kbd></button>
                <button onClick={() => run("conversation")}><MessagesSquare />{t("conversation")}<kbd>C</kbd></button>
                <button onClick={() => run("gallery")}><ImageIcon />{t("gallery")}<kbd>G</kbd></button>
                <button onClick={() => run("fold")}><FoldVertical />{t("collapse_all")}<kbd>⇧C</kbd></button>
              </>
            )}
            <button onClick={() => run("cmdk")}><Search />{t("command_palette")}<kbd>Ctrl K</kbd></button>
          </nav>
        </>
      )}

      <footer className="pop-foot">
        <button onClick={() => chrome.runtime.openOptionsPage()}>{t("settings")}</button>
        <button onClick={() => chrome.tabs.create({ url: chrome.runtime.getURL("src/pages/analytics/index.html") })}>{t("analytics")}</button>
        <Look onLang={() => redraw((n) => n + 1)} />
      </footer>
    </>
  );
}

function Note({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return <div className="pop-note"><strong>{title}</strong><p>{text}</p>{children}</div>;
}

/** One line per comment: indented and coloured by depth, longer when it says more. */
function ThreadMap({ info, onJump }: { info: Info; onJump: (i: number) => void }) {
  const all = info.map;
  const step = Math.max(1, Math.ceil(all.length / 84));
  const shown = all.map((c, i) => [...c, i] as const).filter((_, i) => i % step === 0);
  return (
    <>
      <p className="pop-title">{info.title}</p>
      <p className="pop-count">{all.length} {t("comments")}</p>
      <div className="pop-lines">
        {shown.map(([depth, length, i], n) => (
          <button key={i} className="pop-line" tabIndex={-1} aria-label={`Comment ${i + 1}`} onClick={() => onJump(i)}
            style={{ paddingInlineStart: Math.min(depth, 6) * 20, "--c": `var(--rpt-d${depth % 6})`, "--n": n / shown.length } as CSSProperties}>
            <i style={{ width: `${Math.min(100, 8 + Math.log2(1 + length) * 9)}%` }} />
          </button>
        ))}
      </div>
    </>
  );
}
