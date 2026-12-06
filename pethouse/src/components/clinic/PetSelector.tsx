import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { SelectableCard } from "@/components/ui/SelectableCard";
import type { PetProfile, PetRecordStatus } from "@/types";
import { cn } from "@/utils/classNames";

const RECORD_STYLE: Record<PetRecordStatus, { icon: string; text: string }> = {
  healthy: { icon: "check_circle", text: "text-secondary" },
  due: { icon: "schedule", text: "text-primary" },
  new: { icon: "fiber_new", text: "text-tertiary" },
};

interface PetSelectorProps {
  pets: readonly PetProfile[];
  /** null = belum dikonfirmasi — sengaja tidak diprasetel agar pengguna memilih secara sadar. */
  selectedPetId: string | null;
  onSelect: (petId: string) => void;
  onAddPet: () => void;
}

export function PetSelector({ pets, selectedPetId, onSelect, onAddPet }: PetSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-space-md sm:grid-cols-3">
      {selectedPetId === null && (
        <div className="col-span-full flex items-center gap-2 rounded-xl bg-secondary/10 px-space-md py-2.5 text-label-md font-bold text-secondary">
          <Icon name="touch_app" className="text-base" />
          Ketuk salah satu anabul yang perlu ditangani untuk melanjutkan.
        </div>
      )}
      {pets.map((pet) => {
        const isSelected = pet.id === selectedPetId;
        const record = RECORD_STYLE[pet.recordStatus];

        return (
          <SelectableCard key={pet.id} selected={isSelected} onSelect={() => onSelect(pet.id)}>
            <div className="mb-3 flex items-center gap-3">
              <div className="relative">
                <Avatar image={pet.avatar} name={pet.name} size="lg" className="shadow-sm" />
                {isSelected && (
                  <span className="absolute bottom-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] text-on-secondary ring-2 ring-surface-container-lowest">
                    ✓
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-headline-sm text-on-surface">{pet.name}</h3>
                <p
                  className={cn(
                    "text-label-sm font-bold uppercase tracking-wide",
                    isSelected ? "text-primary" : "text-on-surface-variant",
                  )}
                >
                  {pet.breed}
                </p>
              </div>
            </div>
            <div className="space-y-1 text-body-md text-on-surface-variant">
              <div className="flex justify-between">
                <span>Spesies:</span>
                <span className="text-body-bold text-on-surface">{pet.speciesLabel}</span>
              </div>
              <div className="flex justify-between">
                <span>Berat:</span>
                <span className="text-body-bold text-on-surface">{pet.weightLabel}</span>
              </div>
              <div className="flex justify-between">
                <span>Rekam:</span>
                <span className={cn("flex items-center gap-1 text-body-bold", record.text)}>
                  <Icon name={record.icon} className="text-xs" /> {pet.recordLabel}
                </span>
              </div>
            </div>
          </SelectableCard>
        );
      })}

      <button
        type="button"
        onClick={onAddPet}
        className="group flex min-h-[140px] flex-col items-center justify-center rounded-xl bg-surface-container-high p-4 text-center transition-all duration-200 hover:bg-surface-container"
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-lowest text-primary shadow-sm transition-transform group-hover:scale-110">
          <Icon name="add" />
        </div>
        <span className="text-headline-sm text-on-surface">+ Anabul Baru</span>
        <span className="mt-1 text-label-sm text-on-surface-variant">Daftarkan kucing / anjing lain</span>
      </button>
    </div>
  );
}
