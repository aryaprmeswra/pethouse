import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import type { Veterinarian } from "@/types";
import { formatPracticeSchedule } from "@/utils/schedule";

export function VeterinarianCard({ vet }: { vet: Veterinarian }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-surface-container-lowest shadow-sm transition-all hover:shadow-md">
      <div className="relative h-64 overflow-hidden bg-surface-container">
        <img
          src={vet.image.src}
          alt={vet.image.alt}
          className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-surface-container-lowest/90 px-2.5 py-1 shadow-sm backdrop-blur">
          <Icon name="star" filled className="text-xs text-primary" />
          <span className="text-label-sm font-bold text-on-surface">{vet.ratingLabel}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-space-md">
        <div>
          <Badge tone={vet.specialtyTone} className="mb-1 px-2 py-0.5">
            {vet.specialty}
          </Badge>
          <h3 className="mb-1 text-headline-sm text-on-surface">{vet.name}</h3>
          <p className="mb-space-md text-body-md text-on-surface-variant">{vet.bio}</p>
          <div className="mb-space-md space-y-1.5 text-body-md text-outline">
            <p className="flex items-center gap-2">
              <Icon name="badge" className="text-sm text-secondary" /> {vet.sipNumber}
            </p>
            <p className="flex items-center gap-2">
              <Icon name="schedule" className="text-sm text-primary" /> Praktik:{" "}
              {formatPracticeSchedule(vet.practiceDays, vet.practiceHours)}
            </p>
          </div>
        </div>
        <ButtonLink to={ROUTES.clinic} variant="tonal" size="sm" fullWidth icon="event" className="py-2.5">
          Konsultasi dengan drh. {vet.firstName}
        </ButtonLink>
      </div>
    </article>
  );
}
