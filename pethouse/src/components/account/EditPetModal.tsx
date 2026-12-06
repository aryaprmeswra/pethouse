import { useEffect } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { useFormFields } from "@/hooks/useFormFields";
import type { PetProfile, NewPetInput } from "@/types";

interface EditPetModalProps {
  isOpen: boolean;
  pet: PetProfile | null;
  onClose: () => void;
  onSave: (petId: string, data: NewPetInput) => void;
  onDelete?: (petId: string) => void;
}

export function EditPetModal({ isOpen, pet, onClose, onSave, onDelete }: EditPetModalProps) {
  const { values, bind, setField, reset } = useFormFields({
    name: "",
    breed: "",
    weight: "",
    age: "",
  });

  useEffect(() => {
    if (pet) {
      setField("name", pet.name || "");
      setField("breed", pet.breed || "");
      setField("weight", pet.weightLabel || "");
      setField("age", "");
    } else {
      reset();
    }
  }, [pet, setField, reset]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!pet) return;
    onSave(pet.id, values);
    onClose();
  };

  const handleDelete = () => {
    if (!pet) return;
    if (window.confirm(`Hapus data anabul "${pet.name}"? Tindakan ini tidak dapat dibatalkan.`)) {
      onDelete?.(pet.id);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Ubah data pasien anabul"
      panelClassName="max-w-md rounded-2xl p-space-lg"
    >
      <div className="mb-space-md flex items-center justify-between">
        <h3 className="text-headline-sm text-on-surface">Ubah Data Pasien Anabul</h3>
        <button type="button" onClick={onClose} aria-label="Tutup" className="text-outline hover:text-on-surface">
          <Icon name="close" />
        </button>
      </div>
      <form className="space-y-space-md" onSubmit={handleSubmit}>
        <FormField variant="muted" label="Nama Panggilan Hewan" htmlFor="edit-pet-name">
          <TextInput variant="muted" id="edit-pet-name" required placeholder="Contoh: Milo" {...bind("name")} />
        </FormField>
        <FormField variant="muted" label="Spesies & Ras" htmlFor="edit-pet-breed">
          <TextInput
            variant="muted"
            id="edit-pet-breed"
            required
            placeholder="Contoh: Kucing Persia / Anjing Poodle"
            {...bind("breed")}
          />
        </FormField>
        <div className="grid grid-cols-2 gap-2">
          <FormField variant="muted" label="Perkiraan Berat (kg)" htmlFor="edit-pet-weight">
            <TextInput variant="muted" id="edit-pet-weight" required placeholder="misal: 3.5 kg" {...bind("weight")} />
          </FormField>
          <FormField variant="muted" label="Usia / Tanggal Lahir" htmlFor="edit-pet-age">
            <TextInput variant="muted" id="edit-pet-age" placeholder="misal: 1.5 Tahun" {...bind("age")} />
          </FormField>
        </div>
        <div className="mt-space-sm flex items-center gap-2 border-t border-outline-variant/30 pt-space-md">
          {onDelete && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-error/40 px-space-md py-3 text-body-bold text-error transition-colors hover:bg-error-container hover:text-on-error-container"
            >
              <Icon name="delete" className="text-base" />
              Hapus
            </button>
          )}
          <Button type="submit" size="lg" className="flex-1 shadow-sm">
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
