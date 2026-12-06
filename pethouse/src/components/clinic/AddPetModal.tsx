import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { useFormFields } from "@/hooks/useFormFields";
import type { NewPetInput } from "@/types";

const INITIAL_VALUES = { name: "", breed: "", weight: "", age: "" };

interface AddPetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (pet: NewPetInput) => void;
}

export function AddPetModal({ isOpen, onClose, onSave }: AddPetModalProps) {
  const { values, bind, reset } = useFormFields(INITIAL_VALUES);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(values);
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Tambah data pasien anabul"
      panelClassName="max-w-md rounded-2xl p-space-lg"
    >
      <div className="mb-space-md flex items-center justify-between">
        <h3 className="text-headline-sm text-on-surface">Tambah Data Pasien Anabul</h3>
        <button type="button" onClick={onClose} aria-label="Tutup" className="text-outline hover:text-on-surface">
          <Icon name="close" />
        </button>
      </div>
      <form className="space-y-space-md" onSubmit={handleSubmit}>
        <FormField variant="muted" label="Nama Panggilan Hewan" htmlFor="new-pet-name">
          <TextInput variant="muted" id="new-pet-name" required placeholder="Contoh: Milo" {...bind("name")} />
        </FormField>
        <FormField variant="muted" label="Spesies & Ras" htmlFor="new-pet-breed">
          <TextInput
            variant="muted"
            id="new-pet-breed"
            required
            placeholder="Contoh: Kucing Persia / Anjing Poodle"
            {...bind("breed")}
          />
        </FormField>
        <div className="grid grid-cols-2 gap-2">
          <FormField variant="muted" label="Perkiraan Berat (kg)" htmlFor="new-pet-weight">
            <TextInput variant="muted" id="new-pet-weight" required placeholder="misal: 3.5 kg" {...bind("weight")} />
          </FormField>
          <FormField variant="muted" label="Usia / Tanggal Lahir" htmlFor="new-pet-age">
            <TextInput variant="muted" id="new-pet-age" placeholder="misal: 1.5 Tahun" {...bind("age")} />
          </FormField>
        </div>
        <Button type="submit" fullWidth size="lg" className="shadow-sm">
          Simpan Profil Anabul
        </Button>
      </form>
    </Modal>
  );
}
