import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { Container } from "@/components/ui/Section";
import { BREEDING_STAGES } from "@/data/breeding";

export function BreedingStagesSection() {
  return (
    <section className="bg-background px-margin py-20">
      <Container className="px-0">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-label-md font-bold uppercase tracking-wider text-primary">
              Protokol Reproduksi Klinis
            </span>
            <h2 className="mt-1 text-headline-lg text-on-surface">4 Tahap Pembiakan Bertanggung Jawab</h2>
          </div>
          <p className="max-w-md text-body-md text-on-surface-variant">
            Sistem manajemen pembiakan terstruktur yang menjamin kesehatan holistik indukan betina,
            kualitas gen pejantan, dan masa depan generasi anakan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
          {BREEDING_STAGES.map((stage) => (
            <article
              key={stage.step}
              className="flex flex-col justify-between rounded-2xl bg-surface-container-lowest p-6 shadow-sm transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-display-lg font-extrabold text-primary/20">{stage.step}</span>
                <IconBadge icon={stage.icon} tone="primaryFixed" className="text-on-primary-fixed" />
              </div>
              <div>
                <span className="mb-1 inline-block text-label-sm font-bold uppercase tracking-wider text-primary">
                  {stage.category}
                </span>
                <h3 className="mb-2 text-title-md font-bold text-on-surface">{stage.title}</h3>
                <p className="text-body-md leading-relaxed text-on-surface-variant">{stage.description}</p>
              </div>
              <div className="mt-6 flex items-center gap-1 border-t border-outline-variant/20 pt-4 text-label-md text-secondary">
                {stage.highlight}
                <Icon name="check_circle" className="text-sm" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
