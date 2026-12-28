// The one switch used on every page.
export function Toggle({ checked, onChange, label, hint, name }: {
  checked: boolean; onChange: (v: boolean) => void; label?: string; hint?: string;
  /** What a screen reader says when there is no visible label. */
  name?: string;
}) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer py-1.5">
      {label && (
        <span className="min-w-0">
          {label}
          {hint && <span className="block text-muted">{hint}</span>}
        </span>
      )}
      <button
        type="button" role="switch" aria-checked={checked} aria-label={label ?? name}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-[42px] h-6 rounded-full transition-colors duration-200 ${checked ? "bg-accent" : "bg-border-strong"}`}
      >
        <span className={`absolute left-[3px] top-[3px] w-[18px] h-[18px] rounded-full bg-white transition-transform duration-200 ${checked ? "translate-x-[18px]" : ""}`} />
      </button>
    </label>
  );
}
