import { BranchCard } from "@/components/contact/BranchCard";
import { ContactChannelCard } from "@/components/contact/ContactChannelCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { LocationSection } from "@/components/home/LocationSection";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRANCHES, OPERATING_HOURS, SITE } from "@/constants/site";
import { cn } from "@/utils/classNames";

export function ContactPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Layanan Pelanggan"
        eyebrowIcon="support_agent"
        title={
          <>
            Hubungi <span className="text-primary">PetHouse</span>
          </>
        }
        description="Tim kami siap membantu pertanyaan layanan, pesanan, maupun kondisi darurat anabul Anda."
      />

      <Section tone="background" spacing="py-space-lg">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          <ContactChannelCard
            icon="emergency"
            tone="errorContainer"
            title="Hotline Darurat 24/7"
            value={SITE.emergencyPhone.display}
            caption="Ambulans hewan & penanganan triage"
            href={SITE.emergencyPhone.href}
          />
          <ContactChannelCard
            icon="chat"
            tone="secondaryFixed"
            title="WhatsApp"
            value={SITE.whatsapp.display}
            caption="Konfirmasi reservasi & konsultasi"
            href={SITE.whatsapp.href}
            external
          />
          <ContactChannelCard
            icon="mail"
            tone="primaryFixed"
            title="Email"
            value={SITE.email}
            caption="Balasan maksimal 1x24 jam kerja"
            href={`mailto:${SITE.email}`}
          />
        </div>
      </Section>

      <Section tone="low">
        <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <Card radius="3xl" padding="lg">
              <div className="mb-space-md flex items-center gap-2 text-headline-sm text-on-surface">
                <Icon name="schedule" className="text-primary" />
                <h2>Jam Operasional</h2>
              </div>
              <ul className="space-y-space-sm text-body-md text-on-surface-variant">
                {OPERATING_HOURS.map((hour, index) => (
                  <li
                    key={hour.label}
                    className={cn(
                      "flex justify-between gap-3",
                      index < OPERATING_HOURS.length - 1 && "border-b border-outline-variant/20 pb-space-sm",
                    )}
                  >
                    <span>{hour.label}</span>
                    <span className={cn("text-right text-body-bold", hour.isEmergency ? "text-error" : "text-on-surface")}>
                      {hour.value}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="background">
        <SectionHeader
          eyebrow="Jaringan Klinik"
          eyebrowTone="secondary"
          title="Cabang PetHouse"
          description="Pilih cabang terdekat untuk reservasi klinik, grooming, maupun penitipan."
        />
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </Section>

      <LocationSection />
    </div>
  );
}
