import { ButtonLink } from "@/components/ui/Button";
import { IconTextRow } from "@/components/ui/IconTextRow";
import { Section } from "@/components/ui/Section";
import { IMAGES } from "@/constants/images";
import { SITE } from "@/constants/site";
import { FACILITY_DETAILS } from "@/data/home";

export function LocationSection() {
  return (
    <Section tone="low">
      <div className="overflow-hidden rounded-3xl bg-surface-container-lowest shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between p-space-lg lg:col-span-5 lg:p-space-xl">
            <div>
              <span className="mb-1 block text-label-sm font-bold uppercase tracking-wider text-primary">
                Kunjungi Fasilitas Kami
              </span>
              <h3 className="mb-space-md text-headline-lg text-on-surface">
                Rumah Sakit Hewan & Pet Center Utama
              </h3>
              <div className="mb-space-lg space-y-space-md">
                {FACILITY_DETAILS.map((detail) => (
                  <IconTextRow
                    key={detail.title}
                    icon={detail.icon}
                    title={detail.title}
                    description={detail.description}
                    iconClassName={detail.tone === "primary" ? "text-primary" : "text-secondary"}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-space-md">
              <ButtonLink href={SITE.mapsUrl} external size="sm" icon="navigation" className="py-2.5">
                Buka Google Maps
              </ButtonLink>
              <span className="text-label-sm text-outline">Buka Setiap Hari (24 Jam)</span>
            </div>
          </div>
          <div className="h-80 min-h-[360px] lg:col-span-7 lg:h-auto">
            <img
              src={IMAGES.mapBackdrop.src}
              alt={IMAGES.mapBackdrop.alt}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
