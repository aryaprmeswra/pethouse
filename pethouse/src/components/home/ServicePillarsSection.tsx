import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusDot } from "@/components/ui/StatusDot";
import { SERVICE_PILLARS } from "@/data/home";
import { cn } from "@/utils/classNames";

export function ServicePillarsSection() {
  return (
    <Section tone="low" id="services-section">
      <SectionHeader
        eyebrow="Ekosistem 360 Derajat"
        title="5 Pilar Layanan Terbaik PetHouse"
        description="Setiap unit didukung oleh tim profesional berlisensi dan fasilitas berstandar medis mutakhir."
      />
      <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-5">
        {SERVICE_PILLARS.map((pillar) => {
          const textTone = pillar.tone === "primary" ? "text-primary" : "text-secondary";
          const statusTextTone = pillar.statusTone === "primary" ? "text-primary" : "text-secondary";

          return (
            <Link key={pillar.id} to={pillar.to} className="group block">
              <Card
                interactive
                className="flex h-full flex-col justify-between transition-all duration-300 group-hover:-translate-y-1"
              >
                <div>
                  <IconBadge
                    icon={pillar.icon}
                    tone={pillar.tone === "primary" ? "primaryFixed" : "secondaryFixed"}
                    className={cn(
                      "mb-space-md transition-colors",
                      pillar.tone === "primary"
                        ? "group-hover:bg-primary group-hover:text-on-primary"
                        : "group-hover:bg-secondary group-hover:text-on-secondary",
                    )}
                  />
                  <div className="mb-2 flex items-center gap-1.5">
                    <StatusDot tone={pillar.statusTone} className="h-2 w-2" />
                    <span className={cn("text-label-sm font-bold", statusTextTone)}>{pillar.statusLabel}</span>
                  </div>
                  <h3 className="mb-1 text-title-md text-on-surface">{pillar.title}</h3>
                  <p className="text-body-md leading-relaxed text-on-surface-variant">{pillar.description}</p>
                </div>
                <div className="mt-space-md flex items-center justify-between pt-space-md">
                  <span className={cn("text-label-md font-bold", textTone)}>{pillar.footerLabel}</span>
                  <Icon
                    name="arrow_forward"
                    className={cn("text-lg transition-transform group-hover:translate-x-1", textTone)}
                  />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
