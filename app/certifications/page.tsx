import Section from "@/components/Section";
import { certifications } from "@/lib/data";

export default function CertificationsPage() {
  return (
    <Section
      title="Certifications"
      subtitle="Credentials that support my BI and analytics work."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((c) => (
          <div key={c.name} className="rounded-2xl border border-border bg-card p-6">
            <p className="font-semibold">{c.name}</p>
            <p className="text-muted text-sm mt-2">{c.issuer}</p>
            <p className="text-muted text-sm mt-1">{c.date}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
