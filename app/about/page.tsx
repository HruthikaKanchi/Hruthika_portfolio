import Section from "@/components/Section";
import { PrimaryButton, SecondaryButton } from "@/components/CTA";

export default function AboutPage() {
  return (
    <Section
      title="About me"
      subtitle="I build BI solutions that stakeholders trust — accurate metrics, clean models, and dashboards designed for action."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-muted">
            I’m Hruthika Kanchi, a Data Analyst & Power BI Developer. I work across Power BI, SQL, Python, and cloud
            data systems to deliver interactive reporting for portfolio tracking, performance monitoring, and decision-making.
          </p>
          <p className="text-muted">
            My approach is simple: define the KPI clearly, model the data cleanly, validate the numbers, then build
            dashboards that help teams move faster.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryButton href="/projects" label="View Projects" />
            <SecondaryButton href="/experience" label="Experience Timeline" />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {[
            { t: "Strengths", d: ["Data modeling + DAX", "Validation & reconciliation", "Stakeholder-friendly reporting"] },
            { t: "What I enjoy", d: ["Building KPI scorecards", "Improving refresh reliability", "Simplifying reporting workflows"] }
          ].map((card) => (
            <div key={card.t} className="rounded-2xl border border-border bg-card p-6">
              <p className="font-semibold">{card.t}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {card.d.map((x) => <li key={x}>• {x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
