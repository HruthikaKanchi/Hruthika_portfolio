import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";
import { PrimaryButton } from "@/components/CTA";

export default function ProjectsPage() {
  return (
    <Section
      title="Projects"
      subtitle="Case-study style projects based on my BI and analytics experience."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Want a walkthrough?</p>
          <p className="text-muted text-sm mt-1">I can explain modeling choices, DAX patterns, and refresh strategies.</p>
        </div>
        <PrimaryButton href="/contact" label="Request a walkthrough" />
      </div>
    </Section>
  );
}
