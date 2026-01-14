export default function Timeline({
  items
}: {
  items: { company: string; title: string; location: string; dates: string; bullets: string[] }[];
}) {
  return (
    <div className="space-y-6">
      {items.map((role) => (
        <div key={role.company + role.dates} className="rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold">{role.title}</h3>
              <p className="text-muted text-sm">{role.company} • {role.location}</p>
            </div>
            <p className="text-muted text-sm">{role.dates}</p>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {role.bullets.map((b) => (
              <li key={b}>• {b}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
