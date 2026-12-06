import { Accordion } from "@/components/ui/Accordion";
import { BREEDING_FAQS } from "@/data/breeding";

export function BreedingFaqSection() {
  return (
    <section className="bg-surface-container-low px-margin py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <span className="text-label-md font-bold uppercase tracking-wider text-primary">
            Panduan & Regulasi
          </span>
          <h2 className="mt-1 text-headline-lg text-on-surface">FAQ Pembiakan Hewan yang Bertanggung Jawab</h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Memahami hukum, etika, dan batas biologis demi kelangsungan hidup anak bulu yang bahagia dan
            sehat.
          </p>
        </div>
        <Accordion items={BREEDING_FAQS} />
      </div>
    </section>
  );
}
