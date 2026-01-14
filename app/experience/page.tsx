import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import { experience } from "@/lib/data";

export default function ExperiencePage() {
  return (
    <Section
      title="Experience"
      subtitle="Roles focused on Power BI delivery, KPI reporting, modeling, validation, and stakeholder collaboration."
    >
      <Timeline items={experience} />
    </Section>
  );
}
