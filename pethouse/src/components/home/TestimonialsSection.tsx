import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StarRating } from "@/components/ui/StarRating";
import { TESTIMONIALS } from "@/data/home";

export function TestimonialsSection() {
  return (
    <Section>
      <SectionHeader
        align="center"
        eyebrow="Cerita Nyata Pemilik"
        eyebrowTone="secondary"
        title="Mengapa PetHouse Dipercaya Ribuan Pawrents"
        description="Kebahagiaan dan kesembuhan anabul adalah dedikasi harian kami tanpa kompromi."
      />
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
        {TESTIMONIALS.map((testimonial) => (
          <Card key={testimonial.id} as="figure" radius="3xl" padding="lg" className="flex flex-col justify-between">
            <div>
              <StarRating rating={5} className="mb-space-md" />
              <blockquote className="mb-space-lg text-body-md italic leading-relaxed text-on-surface-variant">
                "{testimonial.quote}"
              </blockquote>
            </div>
            <figcaption className="flex items-center gap-3 pt-space-md">
              <Avatar image={testimonial.avatar} name={testimonial.authorName} />
              <div>
                <p className="text-body-bold text-on-surface">{testimonial.authorName}</p>
                <p className="text-label-sm text-outline">{testimonial.petLabel}</p>
              </div>
            </figcaption>
          </Card>
        ))}
      </div>
    </Section>
  );
}
