import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/constants/routes";

export function NotFoundPage() {
  return (
    <Section tone="low" spacing="py-space-xl">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-space-md py-space-xl text-center">
        <div className="relative">
          <span className="text-[120px] font-extrabold leading-none tracking-tight text-primary/20">404</span>
          <Icon
            name="pets"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl text-primary"
          />
        </div>
        <h1 className="text-headline-lg text-on-surface">Halaman Tidak Ditemukan</h1>
        <p className="text-body-lg text-on-surface-variant">
          Sepertinya anabul kami membawa halaman ini pergi bermain. Periksa kembali alamat yang Anda tuju atau
          kembali ke beranda.
        </p>
        <div className="flex flex-col gap-space-sm pt-space-sm sm:flex-row">
          <ButtonLink to={ROUTES.home} icon="home">
            Kembali ke Beranda
          </ButtonLink>
          <ButtonLink to={ROUTES.petShop} variant="outlineLight" icon="storefront">
            Jelajahi Pet Shop
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
