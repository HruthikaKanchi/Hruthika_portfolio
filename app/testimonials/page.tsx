import Section from "@/components/Section";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { testimonials } from "@/lib/data";

export default function TestimonialsPage() {
  return (
    <Section
      title="Testimonials"
      subtitle="Placeholder testimonials — replace later with real feedback from managers/peers."
    >
      <TestimonialCarousel items={testimonials} />
    </Section>
  );
}
