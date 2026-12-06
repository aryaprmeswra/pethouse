import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { BREEDING_CANDIDATES, BREED_FILTER_OPTIONS } from "@/data/breeding";
import type { BreedFilter, BreedingCandidate } from "@/types";
import { CandidateCard } from "./CandidateCard";

interface CandidateShowcaseProps {
  onSelectCandidate: (candidate: BreedingCandidate) => void;
}

export function CandidateShowcase({ onSelectCandidate }: CandidateShowcaseProps) {
  const [filter, setFilter] = useState<BreedFilter>("all");

  const visibleCandidates = useMemo(
    () =>
      filter === "all"
        ? BREEDING_CANDIDATES
        : BREEDING_CANDIDATES.filter((candidate) => candidate.species === filter),
    [filter],
  );

  return (
    <section className="bg-surface-container-low px-margin py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 text-label-md font-bold uppercase tracking-wider text-primary">
              Showcase Garis Keturunan Pilihan
              <Icon name="award_star" className="text-sm" />
            </div>
            <h2 className="text-headline-lg text-on-surface">Pejantan & Indukan Terakreditasi</h2>
            <p className="text-body-md text-on-surface-variant">
              Semua individu telah lulus uji genetik ekstensif, terbebas dari cacat fisik keturunan,
              dan memiliki temperamen teruji.
            </p>
          </div>
          <ToggleGroup
            variant="pillPlain"
            ariaLabel="Filter spesies"
            options={BREED_FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
            className="flex items-center gap-2 overflow-x-auto pb-2"
          />
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
          {visibleCandidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} onSelect={onSelectCandidate} />
          ))}

          <div className="flex flex-col justify-between rounded-2xl bg-primary p-8 text-on-primary shadow-lg">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-on-primary/10">
                <Icon name="pets" className="text-2xl text-on-primary" />
              </div>
              <h3 className="mb-3 text-headline-sm font-bold">Punya Pejantan / Indukan Unggul?</h3>
              <p className="mb-4 text-body-md leading-relaxed opacity-90">
                Daftarkan anabul kesayangan Anda ke dalam Registry Pembiakan Etis PetHouse. Kami
                membantu pengurusan uji genetik resmi, penerbitan sertifikat bebas penyakit, dan
                mencarikan pasangan pemacakan terpercaya.
              </p>
            </div>
            <ButtonLink href="#booking-form" variant="inverse">
              Registrasi Anabul Anda
              <Icon name="arrow_forward" className="text-sm" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
