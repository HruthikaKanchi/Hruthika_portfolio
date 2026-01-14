import Section from "@/components/Section";
import SkillGroup from "@/components/SkillGroup";
import { skills } from "@/lib/data";

export default function SkillsPage() {
  return (
    <Section
      title="Skills"
      subtitle="End-to-end BI: data → model → dashboard → validated insights."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((g) => (
          <SkillGroup key={g.title} title={g.title} items={g.items} />
        ))}
      </div>
    </Section>
  );
}
