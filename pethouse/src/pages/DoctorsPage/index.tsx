import { useMemo, useState } from "react";
import { DoctorScheduleTable } from "@/components/doctors/DoctorScheduleTable";
import { VeterinarianCard } from "@/components/doctors/VeterinarianCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { SearchField } from "@/components/ui/SearchField";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { VETERINARIANS } from "@/data/home";
import { WEEKDAY_FILTER_OPTIONS } from "@/data/doctors";
import type { Weekday } from "@/types";

type DayFilter = Weekday | "all";

export function DoctorsPage() {
  const [keyword, setKeyword] = useState("");
  const [day, setDay] = useState<DayFilter>("all");

  const visibleVets = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    return VETERINARIANS.filter((vet) => {
      const matchesDay = day === "all" || vet.practiceDays.includes(day);
      const matchesKeyword =
        !normalizedKeyword ||
        vet.name.toLowerCase().includes(normalizedKeyword) ||
        vet.specialty.toLowerCase().includes(normalizedKeyword);
      return matchesDay && matchesKeyword;
    });
  }, [keyword, day]);

  const handleReset = () => {
    setKeyword("");
    setDay("all");
  };

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Tenaga Medis Ahli"
        eyebrowIcon="stethoscope"
        title={
          <>
            Jadwal <span className="text-primary">Dokter Hewan</span> Spesialis
          </>
        }
        description="Temukan dokter yang sesuai kebutuhan anabul Anda dan lihat hari praktiknya sebelum membuat janji."
      />

      <Section tone="background">
        <Card padding="md" className="mb-space-lg flex flex-col gap-space-md lg:flex-row lg:items-center lg:justify-between">
          <SearchField
            aria-label="Cari dokter atau spesialisasi"
            placeholder="Cari nama dokter atau spesialisasi..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            wrapperClassName="w-full lg:max-w-sm"
          />
          <div className="no-scrollbar overflow-x-auto">
            <ToggleGroup
              ariaLabel="Filter hari praktik"
              options={WEEKDAY_FILTER_OPTIONS}
              value={day}
              onChange={setDay}
              className="flex items-center gap-space-xs"
            />
          </div>
        </Card>

        {visibleVets.length === 0 ? (
          <EmptyState
            icon="person_search"
            title="Dokter tidak ditemukan"
            description="Tidak ada dokter yang cocok dengan pencarian atau hari praktik yang Anda pilih."
            action={
              <Button variant="tonal" size="sm" onClick={handleReset}>
                Reset Filter
              </Button>
            }
          />
        ) : (
          <>
            <SectionHeader
              eyebrow="Jadwal Mingguan"
              eyebrowTone="secondary"
              title="Hari Praktik Dokter"
              description="Tanda centang menunjukkan hari dokter bertugas di klinik utama."
            />
            <DoctorScheduleTable vets={visibleVets} />

            <div className="mt-space-xl grid grid-cols-1 gap-gutter md:grid-cols-3">
              {visibleVets.map((vet) => (
                <VeterinarianCard key={vet.id} vet={vet} />
              ))}
            </div>
          </>
        )}
      </Section>

    </div>
  );
}
