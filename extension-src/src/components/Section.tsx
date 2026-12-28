import type { ReactNode } from "react";

export function Section({ title, desc, children, right }: {
  title: string; desc?: string; children: ReactNode; right?: ReactNode;
}) {
  return (
    <section className="section">
      <header>
        <h2>{title}</h2>
        {desc && <p>{desc}</p>}
        {right}
      </header>
      <div className="space-y-2 min-w-0">{children}</div>
    </section>
  );
}
