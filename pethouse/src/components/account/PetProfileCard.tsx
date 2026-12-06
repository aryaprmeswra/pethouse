import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { PetProfile, PetRecordStatus } from "@/types";
import { cn } from "@/utils/classNames";

const RECORD_STYLE: Record<PetRecordStatus, { icon: string; text: string }> = {
  healthy: { icon: "check_circle", text: "text-secondary" },
  due: { icon: "schedule", text: "text-primary" },
  new: { icon: "fiber_new", text: "text-tertiary" },
};

interface PetProfileCardProps {
  pet: PetProfile;
  onEdit?: (pet: PetProfile) => void;
  onDelete?: (pet: PetProfile) => void;
}

export function PetProfileCard({ pet, onEdit, onDelete }: PetProfileCardProps) {
  const record = RECORD_STYLE[pet.recordStatus];
  const rows = [
    { label: "Spesies", value: pet.speciesLabel },
    { label: "Berat", value: pet.weightLabel },
  ];

  return (
    <Card 
      padding="md" 
      interactive 
      onClick={() => onEdit?.(pet)} 
      className={onEdit ? "cursor-pointer transition-all hover:ring-2 hover:ring-primary/20" : undefined}
    >
      <div className="mb-space-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar image={pet.avatar} name={pet.name} size="lg" className="shadow-sm" />
          <div>
            <h3 className="text-headline-sm text-on-surface">{pet.name}</h3>
            <p className="text-label-sm font-bold uppercase tracking-wide text-primary">{pet.breed}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {onEdit && (
            <span 
              title="Ubah data anabul"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-outline hover:text-primary transition-colors"
            >
              <Icon name="edit" className="text-sm" />
            </span>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(pet);
              }}
              title="Hapus data anabul"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-outline hover:bg-error-container hover:text-error transition-colors"
            >
              <Icon name="delete" className="text-sm" />
            </button>
          )}
        </div>
      </div>
      <div className="space-y-1 text-body-md text-on-surface-variant">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between">
            <span>{row.label}:</span>
            <span className="text-body-bold text-on-surface">{row.value}</span>
          </div>
        ))}
        <div className="flex justify-between">
          <span>Rekam Medis:</span>
          <span className={cn("flex items-center gap-1 text-body-bold", record.text)}>
            <Icon name={record.icon} className="text-xs" /> {pet.recordLabel}
          </span>
        </div>
      </div>
    </Card>
  );
}
