// Analytics — 100% local. Reads rpt_analytics / rpt_history / rpt_collections
// buckets produced by the content script and renders totals + rankings.
import { useEffect, useMemo, useState } from "react";
import {
  getAnalytics, getHistory, getCollections,
  type AnalyticsBlob, type HistoryItem, type CollectionItem,
} from "@/lib/storage";
import { t } from "@/lib/i18n";
import { Section } from "@/components/Section";

function fmtDuration(secs: number) {
  const m = Math.round(secs / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}
function download(name: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

export function App() {
  const [a, setA] = useState<AnalyticsBlob>({});
  const [h, setH] = useState<HistoryItem[]>([]);
  const [c, setC] = useState<CollectionItem[]>([]);
  useEffect(() => {
    Promise.all([getAnalytics(), getHistory(), getCollections()]).then(([an, hi, co]) => {
      setA(an); setH(hi); setC(co);
    });
  }, []);
  const topSubs = useMemo(() => {
    return Object.entries(a.subreddits ?? {})
      .sort((x, y) => y[1] - x[1]).slice(0, 10);
  }, [a]);
  const exportJson = () => download("rpt-collections.json", "application/json",
    JSON.stringify({ schema: "rpt-collections/1", exportedAt: new Date().toISOString(), items: c }, null, 2));

  const most = topSubs[0]?.[1] ?? 1;
  return (
    <main className="page">
      <header className="page-head">
        <div><h1>{t("analytics")}</h1><p>{t("footer_privacy")}</p></div>
      </header>
      <div className="totals">
        <Total label={t("posts_viewed")} value={a.postsViewed ?? 0} />
        <Total label={t("comments_read")} value={a.commentsRead ?? 0} />
        <Total label={t("subreddits")} value={Object.keys(a.subreddits ?? {}).length} />
        <Total label={t("reading_time")} value={fmtDuration(a.readingSeconds ?? 0)} />
      </div>

      <Section title={t("top_subs")} desc="Threads you opened in each one.">
        {topSubs.length ? (
          <div className="subs">
            {topSubs.map(([sub, n]) => (
              <a key={sub} href={`https://www.reddit.com/r/${sub}`} target="_blank" rel="noreferrer">
                <i style={{ width: `${(n / most) * 100}%` }} /><span>r/{sub}</span><span>{n}</span>
              </a>
            ))}
          </div>
        ) : <p className="text-muted">Read a few threads and they show up here.</p>}
      </Section>

      <Section title={t("recent_history")}>
        {h.length ? (
          <ul className="rows">
            {h.slice(0, 50).map((e) => (
              <li key={e.url + e.date}>
                <a href={e.url} target="_blank" rel="noreferrer">{e.title || e.url}</a><br />
                <small>{new Date(e.date).toLocaleDateString()}, {e.commentCount ?? 0} {t("comments")}</small>
              </li>
            ))}
          </ul>
        ) : <p className="text-muted">Threads you read show up here.</p>}
      </Section>

      <Section title={t("saved_comments")} right={c.length > 0 && <button className="rpt-btn" onClick={exportJson}>{t("export_json")}</button>}>
        {c.length ? (
          <ul className="rows">
            {c.map((it) => (
              <li key={it.id}>
                <a href={it.url} target="_blank" rel="noreferrer">u/{it.author}</a>{" "}
                <small>{new Date(it.savedAt).toLocaleDateString()}</small>
                <p>{it.body.slice(0, 220)}</p>
              </li>
            ))}
          </ul>
        ) : <p className="text-muted">Press Save under any comment and it shows up here.</p>}
      </Section>
    </main>
  );
}

function Total({ label, value }: { label: string; value: number | string }) {
  return <div><b>{typeof value === "number" ? value.toLocaleString() : value}</b><span>{label}</span></div>;
}
