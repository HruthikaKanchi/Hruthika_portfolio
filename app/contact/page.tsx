import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export default function ContactPage() {
  return (
    <Section
      title="Contact"
      subtitle="Open to Data Analyst / Power BI Developer opportunities and BI collaborations."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          {[
            { k: "Location", v: site.location },
            { k: "Email", v: site.email },
            { k: "Phone", v: site.phone }
          ].map((x) => (
            <div key={x.k} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm text-muted">{x.k}</p>
              <p className="mt-1 font-medium">{x.v}</p>
            </div>
          ))}
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
