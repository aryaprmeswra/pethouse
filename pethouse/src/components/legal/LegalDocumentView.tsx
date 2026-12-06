import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/constants/routes";
import type { LegalDocument } from "@/types";

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow={document.eyebrow}
        eyebrowIcon={document.icon}
        title={document.title}
        description={`Terakhir diperbarui: ${document.lastUpdated}`}
      />

      <Section tone="background">
        <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
          <nav aria-label="Daftar isi" className="sticky top-28 hidden lg:col-span-3 lg:block">
            <Card padding="md">
              <h2 className="mb-space-sm text-label-md font-bold uppercase tracking-wider text-on-surface-variant">
                Daftar Isi
              </h2>
              <ol className="space-y-1">
                {document.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-2 rounded-lg px-2 py-1.5 text-body-md text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                    >
                      <span className="text-outline">{index + 1}.</span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </Card>
          </nav>

          <Card radius="3xl" padding="lg" className="lg:col-span-9 lg:p-space-xl">
            <p className="mb-space-lg text-body-lg leading-relaxed text-on-surface-variant">{document.intro}</p>
            <div className="space-y-space-lg">
              {document.sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <h2 className="mb-space-sm text-headline-sm text-on-surface">
                    {index + 1}. {section.heading}
                  </h2>
                  <div className="space-y-space-sm text-body-md leading-relaxed text-on-surface-variant">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-space-sm list-disc space-y-1 pl-6 text-body-md text-on-surface-variant marker:text-primary">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
            <p className="mt-space-xl border-t border-outline-variant/30 pt-space-md text-body-md text-on-surface-variant">
              Ada pertanyaan tentang dokumen ini?{" "}
              <Link to={ROUTES.contact} className="text-body-bold text-primary hover:underline">
                Hubungi tim kami
              </Link>
              .
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
