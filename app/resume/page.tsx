import Section from "@/components/Section";
import { PrimaryButton, SecondaryButton } from "@/components/CTA";
import { education } from "@/lib/data";

export default function ResumePage() {
  return (
    <Section
      title="Resume"
      subtitle="Download the PDF or browse highlights here."
    >
      <div className="rounded-2xl border border-border bg-card p-8">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">PDF Resume</p>
            <p className="text-muted text-sm mt-1">Your resume is included at <code>/public/resume.pdf</code>.</p>
          </div>
          <div className="flex gap-3">
            <PrimaryButton href="/resume.pdf" label="Download PDF" />
            <SecondaryButton href="/contact" label="Contact" />
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-8">
        <p className="font-semibold">Education</p>
        <div className="mt-4 space-y-4">
          {education.map((e) => (
            <div key={e.school}>
              <p className="font-medium">{e.school}</p>
              <p className="text-muted text-sm">{e.degree}</p>
              <p className="text-muted text-sm">{e.dates} • {e.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
