import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { StarRating } from "@/components/ui/StarRating";
import { StatusDot } from "@/components/ui/StatusDot";
import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import { HERO_TRUST_HIGHLIGHTS } from "@/data/home";
import { cn } from "@/utils/classNames";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-surface-container-low pb-space-xl">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary-fixed/30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-80 w-80 rounded-full bg-secondary-container/20 blur-3xl" />

      <Container className="pt-space-lg">
        <div className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-12">
          <div className="z-10 flex flex-col items-start lg:col-span-7">
            <Badge tone="surface" className="mb-space-md px-3 py-1.5 uppercase tracking-wider text-secondary">
              <StatusDot animation="ping" />
              Klinik & RS Hewan Terakreditasi PDHI
            </Badge>
            <h1 className="mb-space-md text-display-lg-mobile leading-[1.15] tracking-tight text-on-surface sm:text-display-lg">
              Semua Kebutuhan, Kesehatan & Kebahagiaan Anabul Anda dalam{" "}
              <span className="text-primary">Satu Tempat</span>.
            </h1>
            <p className="mb-space-lg max-w-xl text-body-lg leading-relaxed text-on-surface-variant">
              Pusat perawatan hewan modern terpadu di Indonesia. Solusi medis komprehensif mulai dari{" "}
              <strong className="text-body-bold text-on-surface">
                Klinik Hewan 24 Jam, Pet Shop Nutrisi Premium, Grooming Spa, Pet Hotel Berstandar Medis
              </strong>
              , hingga{" "}
              <strong className="text-body-bold text-on-surface">Breeding Bersertifikat Resmi</strong>.
            </p>
            <div className="mb-space-xl flex flex-wrap items-center gap-space-md">
              <ButtonLink to={ROUTES.clinic} icon="calendar_month" className="hover:-translate-y-0.5">
                Buat Janji Klinik
              </ButtonLink>
              <ButtonLink to={ROUTES.petShop} variant="outlineLight" icon="storefront">
                Belanja Kebutuhan Hewan
              </ButtonLink>
            </div>

            <div className="grid w-full max-w-lg grid-cols-3 gap-space-md rounded-2xl bg-surface-container-lowest/80 p-space-md shadow-sm backdrop-blur">
              {HERO_TRUST_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="flex items-center gap-3">
                  <Icon
                    name={item.icon}
                    className={cn("text-2xl", item.tone === "primary" ? "text-primary" : "text-secondary")}
                  />
                  <div>
                    <p className="text-body-bold text-on-surface">{item.title}</p>
                    <p className="text-label-sm text-outline">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-space-md lg:col-span-5 lg:mt-0">
            <div className="relative overflow-hidden rounded-3xl bg-surface-container-highest shadow-xl">
              <img
                src={IMAGES.heroVetWithDog.src}
                alt={IMAGES.heroVetWithDog.alt}
                className="h-[460px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-surface-container-lowest/95 p-space-md shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
                    <Icon name="favorite" className="text-xl" />
                  </div>
                  <div>
                    <p className="text-body-bold text-on-surface">Penanganan Lembut & Empatik</p>
                    <p className="text-label-sm text-outline">Peralatan digital USG 4D & Lab on-site</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-surface-container px-2 py-1 text-label-md text-secondary">
                  <Icon name="check_circle" className="text-xs" />
                  <span>Siap Layani</span>
                </div>
              </div>
            </div>

            <Card className="absolute -bottom-6 -left-8 z-20 hidden max-w-xs items-center gap-3 shadow-xl sm:flex">
              <img
                src={IMAGES.heroGroomingCat.src}
                alt={IMAGES.heroGroomingCat.alt}
                className="h-12 w-12 flex-shrink-0 rounded-xl object-cover"
              />
              <div>
                <StarRating rating={5} />
                <p className="text-label-sm font-semibold text-on-surface">4.9/5 dari 3.800+ Ulasan</p>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
