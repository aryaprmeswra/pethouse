import type { ReactNode } from "react";
import { Badge } from "./Badge";
import { Section } from "./Section";

interface PageHeroProps {
  eyebrow: string;
  eyebrowIcon?: string;
  title: ReactNode;
  description?: string;
  /** Konten tambahan di sisi kanan (statistik, tombol, dsb.). */
  aside?: ReactNode;
}

/** Header halaman standar: pil kategori, judul besar, deskripsi. */
export function PageHero({ eyebrow, eyebrowIcon, title, description, aside }: PageHeroProps) {
  return (
    <Section tone="low" spacing="py-space-lg">
      <div className="flex flex-col items-start justify-between gap-space-lg md:flex-row md:items-end">
        <div className="max-w-2xl space-y-space-xs">
          <Badge tone="secondaryContainer" icon={eyebrowIcon} className="px-3 uppercase tracking-wider">
            {eyebrow}
          </Badge>
          <h1 className="text-display-lg-mobile tracking-tight text-on-surface md:text-display-lg">{title}</h1>
          {description && <p className="text-body-lg text-on-surface-variant">{description}</p>}
        </div>
        {aside}
      </div>
    </Section>
  );
}
