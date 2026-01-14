export default function ProjectCard({
  title,
  summary,
  stack,
  highlights
}: {
  title: string;
  summary: string;
  stack: string[];
  highlights: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 hover:bg-white/5 transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-muted">{summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((s) => (
          <span key={s} className="text-xs rounded-full border border-border px-3 py-1 text-muted">
            {s}
          </span>
        ))}
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {highlights.map((h) => (
          <li key={h} className="text-foreground/90">• {h}</li>
        ))}
      </ul>
    </div>
  );
}
