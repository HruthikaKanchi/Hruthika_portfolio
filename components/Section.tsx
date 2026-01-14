export default function Section({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-16">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-3 text-muted max-w-3xl">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
