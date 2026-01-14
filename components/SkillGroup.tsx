export default function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((i) => (
          <span key={i} className="text-xs rounded-full bg-white/5 border border-border px-3 py-1">
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}
