import Section from "@/components/Section";
import { PrimaryButton, SecondaryButton } from "@/components/CTA";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <>
      <section className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-primary font-medium">Data Analyst • Power BI Developer</p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
              Data dashboards that make decisions easier.
            </h1>
            <p className="mt-5 text-muted text-lg max-w-2xl">
              I’m Hruthika Kanchi — based in Dallas, TX. I build KPI-focused Power BI reporting with strong data
              modeling, DAX, SQL, Python, and cloud platforms like Databricks, Snowflake, and Azure SQL.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/projects" label="View Projects" />
              <SecondaryButton href="/resume" label="Download Resume" />
              <SecondaryButton href="/contact" label="Contact" />
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { k: "Enterprise BI", v: "Power BI Service deployments" },
                { k: "Data Platforms", v: "Jira, Databricks, Snowflake, Azure SQL" },
                { k: "Quality", v: "Validation + reconciliation focus" }
              ].map((x) => (
                <div key={x.k} className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-semibold">{x.k}</p>
                  <p className="text-muted text-sm mt-2">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm text-muted">Focused on</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>• Portfolio & project dashboards (Jira/Jira Align + Databricks)</li>
                <li>• DAX measures & scalable models</li>
                <li>• Refresh reliability & stakeholder-ready reporting</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm text-muted">Tools I use</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Power BI", "DAX", "SQL", "Python", "Databricks", "Snowflake", "Azure SQL"].map((t) => (
                  <span key={t} className="text-xs rounded-full border border-border px-3 py-1 text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Featured projects"
        subtitle="Case-study style projects based on BI delivery: dashboards, modeling, validation, and stakeholder reporting."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>

        <div className="mt-10">
          <PrimaryButton href="/projects" label="See all projects" />
        </div>
      </Section>
    </>
  );
}
