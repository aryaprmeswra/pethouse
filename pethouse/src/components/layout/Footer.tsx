import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import {
  FOOTER_LINKS,
  FOOTER_LOCATIONS,
  OPERATING_HOURS,
  SITE,
} from "@/constants/site";
import { cn } from "@/utils/classNames";
import { BrandLogo } from "./BrandLogo";

const COLUMN_TITLE_CLASSES = "mb-space-md text-title-md text-on-surface";

export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/30 bg-surface-container-low pb-space-lg pt-space-xl">
      <Container>
        <div className="mb-space-xl grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo size="sm" className="mb-space-md" />
            <p className="mb-space-md text-body-md leading-relaxed text-on-surface-variant">
              {SITE.description}
            </p>
            <div className="flex items-center gap-2">
              <Badge tone="secondaryContainer" icon="verified" className="border border-secondary/20">
                SIP Dokter Aktif
              </Badge>
              <Badge tone="neutral" icon="pets">
                PDHI Terdaftar
              </Badge>
            </div>
          </div>

          <div>
            <h4 className={COLUMN_TITLE_CLASSES}>Lokasi & Fasilitas Klinik</h4>
            <ul className="space-y-space-sm text-body-md text-on-surface-variant">
              {FOOTER_LOCATIONS.map((location) => (
                <li key={location.text} className="flex items-start gap-2">
                  <Icon
                    name={location.icon}
                    className={cn(
                      "mt-1 text-sm",
                      location.tone === "primary" ? "text-primary" : "text-secondary",
                    )}
                  />
                  <span>
                    {location.label && <strong>{location.label} </strong>}
                    {location.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={COLUMN_TITLE_CLASSES}>Jam Operasional</h4>
            <ul className="space-y-space-sm text-body-md text-on-surface-variant">
              {OPERATING_HOURS.map((hour, index) => (
                <li
                  key={hour.label}
                  className={cn(
                    "flex justify-between",
                    index < OPERATING_HOURS.length - 1 && "border-b border-outline-variant/20 pb-1",
                  )}
                >
                  <span>{hour.label}</span>
                  <span className={cn("text-body-bold", hour.isEmergency ? "text-error" : "text-on-surface")}>
                    {hour.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={COLUMN_TITLE_CLASSES}>Kontak Siaga & Bantuan</h4>
            <div className="mb-space-sm rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-space-md">
              <span className="mb-1 block text-label-sm uppercase tracking-wider text-error">
                Hotline Darurat 24/7
              </span>
              <a
                href={SITE.emergencyPhone.href}
                className="flex items-center gap-2 text-headline-sm text-on-surface transition-colors hover:text-primary"
              >
                <Icon name="emergency" className="text-error" />
                {SITE.emergencyPhone.display}
              </a>
              <p className="mt-1 text-label-sm text-outline">Ambulans Hewan & Penanganan Triage</p>
            </div>
            <div className="space-y-1 text-body-md text-on-surface-variant">
              <p className="flex items-center gap-2">
                <Icon name="chat" className="text-sm text-secondary" />
                WhatsApp: {SITE.whatsapp.display}
              </p>
              <p className="flex items-center gap-2">
                <Icon name="mail" className="text-sm text-primary" />
                {SITE.email}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-space-sm border-t border-outline-variant/30 pt-space-md text-body-md text-on-surface-variant md:flex-row">
          <p>{SITE.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-space-md gap-y-space-xs text-label-md">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
