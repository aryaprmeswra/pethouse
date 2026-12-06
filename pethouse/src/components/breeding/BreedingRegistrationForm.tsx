import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import {
  BREEDING_SERVICE_OPTIONS,
  BREED_SELECT_OPTIONS,
  GENDER_OPTIONS,
} from "@/data/breeding";
import { useFormFields } from "@/hooks/useFormFields";
import { cn } from "@/utils/classNames";

const INITIAL_VALUES = {
  ownerName: "",
  whatsapp: "",
  petName: "",
  breed: BREED_SELECT_OPTIONS[0].value,
  gender: GENDER_OPTIONS[0].value,
  registrationNumber: "",
  breedingCheckInDate: "",
  breedingCheckOutDate: "",
};

const INITIAL_SERVICES: Record<string, boolean> = Object.fromEntries(
  BREEDING_SERVICE_OPTIONS.map((option) => [option.id, option.defaultChecked]),
);

interface FormGroupProps {
  step: number;
  title: string;
  stepClassName: string;
  children: ReactNode;
}

function FormGroup({ step, title, stepClassName, children }: FormGroupProps) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-title-md font-bold text-on-surface">
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold",
            stepClassName,
          )}
        >
          {step}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

interface BreedingRegistrationFormProps {
  targetCandidate: string;
  onTargetCandidateChange: (value: string) => void;
  onSubmitRequest?: (values: typeof INITIAL_VALUES, targetCandidate: string) => Promise<void>;
}

export function BreedingRegistrationForm({
  targetCandidate,
  onTargetCandidateChange,
  onSubmitRequest,
}: BreedingRegistrationFormProps) {
  const { bind, reset, values } = useFormFields(INITIAL_VALUES);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.breedingCheckOutDate <= values.breedingCheckInDate) {
      return;
    }
    if (onSubmitRequest) {
      await onSubmitRequest(values, targetCandidate);
    }
    setIsSubmitted(true);
    reset();
    setServices(INITIAL_SERVICES);
    onTargetCandidateChange("");
  };

  return (
    <section id="booking-form" className="relative bg-background px-margin py-20">
      <div className="mx-auto max-w-4xl rounded-3xl bg-surface-container-lowest p-8 shadow-xl lg:p-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-label-md font-bold uppercase tracking-wider text-primary">
            Formulir Resmi Pelayanan
          </span>
          <h2 className="mt-1 text-headline-lg font-bold text-on-surface">
            Pendaftaran Program Pembiakan & Pemacakan
          </h2>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Lengkapi detail hewan Anda di bawah. Dokter spesialis reproduksi kami akan menganalisis
            riwayat medis dan menghubungi Anda dalam 1x24 jam kerja.
          </p>
        </div>

        <form className="space-y-8" onSubmit={handleSubmit}>
          <FormGroup step={1} title="Informasi Pemilik Hewan" stepClassName="bg-primary/10 text-primary">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField variant="outlined" label="Nama Lengkap Pemilik" htmlFor="breeding-owner">
                <TextInput variant="outlined" id="breeding-owner" required placeholder="cth. Hendra Wijaya" {...bind("ownerName")} />
              </FormField>
              <FormField variant="outlined" label="Nomor WhatsApp Aktif" htmlFor="breeding-whatsapp">
                <TextInput
                  variant="outlined"
                  id="breeding-whatsapp"
                  type="tel"
                  required
                  placeholder="cth. +62 812 3456 7890"
                  {...bind("whatsapp")}
                />
              </FormField>
            </div>
          </FormGroup>

          <FormGroup step={2} title="Profil & Status Reproduksi Hewan" stepClassName="bg-secondary/10 text-secondary">
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <FormField variant="outlined" label="Nama Anabul" htmlFor="breeding-pet-name">
                <TextInput variant="outlined" id="breeding-pet-name" required placeholder="cth. Mochi" {...bind("petName")} />
              </FormField>
              <FormField variant="outlined" label="Spesies & Ras" htmlFor="breeding-breed">
                <SelectInput variant="outlined" id="breeding-breed" options={BREED_SELECT_OPTIONS} {...bind("breed")} />
              </FormField>
              <FormField variant="outlined" label="Jenis Kelamin">
                <GenderRadioGroup {...bind("gender")} />
              </FormField>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField variant="outlined" label="Nomor Registrasi / Stambum (Opsional)" htmlFor="breeding-registration">
                <TextInput
                  variant="outlined"
                  id="breeding-registration"
                  placeholder="No. IKK / ICA jika sudah ada"
                  {...bind("registrationNumber")}
                />
              </FormField>
              <FormField variant="outlined" label="Tanggal Masuk / Mulai Breeding" htmlFor="breeding-check-in">
                <TextInput variant="outlined" id="breeding-check-in" type="date" required {...bind("breedingCheckInDate")} />
              </FormField>
              <FormField variant="outlined" label="Tanggal Pulang / Selesai Breeding" htmlFor="breeding-check-out">
                <TextInput variant="outlined" id="breeding-check-out" type="date" required min={values.breedingCheckInDate || undefined} {...bind("breedingCheckOutDate")} />
              </FormField>
              <FormField variant="outlined" label="Pejantan / Indukan Tertuju (Opsional)" htmlFor="target-candidate">
                <TextInput
                  variant="outlined"
                  id="target-candidate"
                  placeholder="Pilih dari galeri atau kosongkan"
                  value={targetCandidate}
                  onChange={(event) => onTargetCandidateChange(event.target.value)}
                />
              </FormField>
            </div>
          </FormGroup>

          <FormGroup step={3} title="Rencana Layanan" stepClassName="bg-tertiary/10 text-tertiary">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BREEDING_SERVICE_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface-container-low p-4 transition-colors hover:bg-surface-container"
                >
                  <input
                    type="checkbox"
                    checked={services[option.id]}
                    onChange={(event) =>
                      setServices((previous) => ({ ...previous, [option.id]: event.target.checked }))
                    }
                    className="mt-1 rounded accent-secondary"
                  />
                  <div>
                    <p className="text-body-bold text-on-surface">{option.title}</p>
                    <p className="text-label-md text-on-surface-variant">{option.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </FormGroup>

          <div className="flex items-center gap-3 rounded-xl bg-surface-container-high p-4 text-label-md text-on-surface-variant">
            <Icon name="verified" className="text-xl text-secondary" />
            <span>
              Seluruh pembiakan di PetHouse wajib menandatangani Perjanjian Kesejahteraan Hewan (No
              Puppy/Kitten Mill Guarantee).
            </span>
          </div>

          <div className="flex justify-end">
            <Button type="submit" size="lg" className="w-full px-10 py-3.5 text-body-bold hover:-translate-y-0.5 md:w-auto">
              Kirim Permohonan Konsultasi
              <Icon name="send" />
            </Button>
          </div>
        </form>

        {isSubmitted && (
          <div
            role="status"
            className="mt-6 flex items-center gap-3 rounded-2xl bg-secondary-container p-4 text-on-secondary-container shadow-md"
          >
            <Icon name="task_alt" className="text-2xl" />
            <div>
              <p className="text-body-bold">Permohonan Berhasil Terkirim!</p>
              <p className="text-label-md">
                Tim reproduksi veteriner PetHouse akan segera mengontak Anda untuk penjadwalan pra-skrining.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface GenderRadioGroupProps {
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function GenderRadioGroup({ name, value, onChange }: GenderRadioGroupProps) {
  return (
    <div className="flex items-center gap-4 py-3">
      {GENDER_OPTIONS.map((option) => (
        <label key={option.value} className="flex cursor-pointer items-center gap-2 text-on-surface">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
            className="accent-primary"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
