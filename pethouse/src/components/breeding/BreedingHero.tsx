import { Badge } from "@/components/ui/Badge";
import { IconBadge } from "@/components/ui/IconBadge";
import { StatCard } from "@/components/ui/StatCard";
import { IMAGES } from "@/constants/images";
import { BREEDING_HERO_STATS } from "@/data/breeding";

export function BreedingHero() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-container-low px-margin py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter lg:grid-cols-12">
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <Badge tone="secondaryContainer" icon="verified_user" className="px-3 py-1.5 uppercase tracking-wider shadow-sm">
            Standar Etis IKK & ICA Terverifikasi
          </Badge>
          <h1 className="text-display-lg-mobile leading-tight tracking-tight text-on-surface sm:text-display-lg">
            Layanan Pembiakan & Bersertifikat <span className="text-primary">Breeding Etis</span>
          </h1>
          <p className="max-w-2xl text-body-lg leading-relaxed text-on-surface-variant">
            PetHouse memelopori standar pelestarian genetik hewan kesayangan dengan integritas
            tertinggi di Indonesia. Kami menolak praktik pembiakan berlebih (overbreeding),
            mewajibkan uji tapis DNA bebas penyakit herediter, serta menjamin hak kesejahteraan mutlak
            bagi setiap indukan dan anakan.
          </p>
          <div className="grid w-full grid-cols-3 gap-4 pt-4">
            {BREEDING_HERO_STATS.map((stat) => (
              <StatCard key={stat.label} size="sm" {...stat} />
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:col-span-5">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-surface-container shadow-xl">
            <img
              src={IMAGES.breedingHero.src}
              alt={IMAGES.breedingHero.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-2xl bg-surface/90 p-4 shadow-lg backdrop-blur-md">
              <IconBadge icon="workspace_premium" tone="secondarySolid" size="md" shape="circle" />
              <div>
                <p className="text-title-md font-bold text-on-surface">Akreditasi Medis Penuh</p>
                <p className="text-label-md text-on-surface-variant">
                  Didukung Dewan Dokter Hewan Reproduksi PDHI
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
