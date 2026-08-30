export function StatusBadge({ label }: { label: string }) {
  const isComplete = /complete/i.test(label);
  const isProgress = /progress/i.test(label);

  const dot = isComplete ? "●" : isProgress ? "◐" : "●";
  const color = isComplete
    ? "text-[var(--color-green)]"
    : isProgress
    ? "text-[var(--color-amber)]"
    : "text-[var(--color-cyan)]";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface-2)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-dim)]">
      <span className={color}>{dot}</span>
      {label}
    </span>
  );
}
