import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { BreedingCandidate, BreedingRole } from "@/types";
import { cn } from "@/utils/classNames";

const ROLE_STYLE: Record<BreedingRole, { label: string; badgeTone: "primary" | "secondary"; roleName: string }> = {
  stud: { label: "STUD / PEJANTAN", badgeTone: "primary", roleName: "Pejantan" },
  dam: { label: "DAM / INDUKAN", badgeTone: "secondary", roleName: "Indukan" },
};

/** Label yang diisikan ke form: "Nama (Ras (Peran))". */
export function getCandidateTargetLabel(candidate: BreedingCandidate): string {
  return `${candidate.name} (${candidate.breedName} (${ROLE_STYLE[candidate.role].roleName}))`;
}

interface CandidateCardProps {
  candidate: BreedingCandidate;
  onSelect: (candidate: BreedingCandidate) => void;
}

export function CandidateCard({ candidate, onSelect }: CandidateCardProps) {
  const role = ROLE_STYLE[candidate.role];
  const details = [
    { label: "No. Microchip:", value: candidate.microchip, isMono: true },
    { label: "Status Genetik:", value: candidate.geneticStatus },
    { label: "Sertifikat:", value: candidate.certificate },
  ];

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="relative h-64 w-full bg-surface-container">
        <img src={candidate.image.src} alt={candidate.image.alt} className="h-full w-full object-cover" />
        <Badge tone={role.badgeTone} className="absolute left-3 top-3 shadow">
          {role.label}
        </Badge>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-label-sm text-secondary backdrop-blur-sm">
          <Icon name="verified" className="text-xs" />
          {candidate.certificationBadge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div>
          <div className="mb-1 flex items-baseline justify-between">
            <h3 className="text-headline-sm font-bold text-on-surface">{candidate.name}</h3>
            <span className="text-label-md font-bold text-primary">{candidate.age}</span>
          </div>
          <p className="text-body-md text-on-surface-variant">{candidate.breedDescription}</p>
        </div>
        <div className="space-y-1.5 rounded-xl bg-surface-container-low p-3 text-label-md">
          {details.map((detail) => (
            <div key={detail.label} className="flex justify-between gap-3">
              <span className="text-on-surface-variant">{detail.label}</span>
              <span className={cn("text-right font-bold text-on-surface", detail.isMono && "font-mono")}>
                {detail.value}
              </span>
            </div>
          ))}
        </div>
        <Button variant="tonal" size="sm" fullWidth icon="event" className="py-2.5" onClick={() => onSelect(candidate)}>
          Ajukan Janji Pemacakan
        </Button>
      </div>
    </article>
  );
}
