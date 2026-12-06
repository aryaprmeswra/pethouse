import { Link } from "react-router-dom";
import { VeterinarianCard } from "@/components/doctors/VeterinarianCard";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { VETERINARIANS } from "@/data/home";

export function VeterinariansSection() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Tenaga Medis Ahli"
        eyebrowTone="secondary"
        title="Dokter Hewan Spesialis Kami"
        aside={
          <Link
            to={ROUTES.doctors}
            className="inline-flex items-center gap-1 text-body-bold text-primary hover:underline"
          >
            Lihat Jadwal Seluruh Dokter <Icon name="east" className="text-base" />
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
        {VETERINARIANS.map((vet) => (
          <VeterinarianCard key={vet.id} vet={vet} />
        ))}
      </div>
    </Section>
  );
}
