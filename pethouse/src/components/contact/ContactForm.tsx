import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, SelectInput, TextArea, TextInput } from "@/components/ui/FormControls";
import { useToast } from "@/context/ToastContext";
import { useFormFields } from "@/hooks/useFormFields";
import type { SelectOption } from "@/types";

const TOPIC_OPTIONS: readonly SelectOption[] = [
  "Pertanyaan Layanan Klinik",
  "Pesanan Pet Shop",
  "Reservasi Grooming & Pet Hotel",
  "Layanan Breeding",
  "Saran & Masukan",
].map((label) => ({ value: label, label }));

const INITIAL_VALUES = {
  name: "",
  email: "",
  topic: TOPIC_OPTIONS[0].value,
  message: "",
};

export function ContactForm() {
  const { showToast } = useToast();
  const { bind, reset } = useFormFields(INITIAL_VALUES);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showToast("Pesan Anda terkirim. Tim kami akan membalas dalam 1x24 jam.");
    reset();
  };

  return (
    <Card radius="3xl" padding="lg" className="shadow-md lg:p-space-xl">
      <span className="mb-1 block text-label-sm font-bold uppercase tracking-wider text-primary">
        Kirim Pesan
      </span>
      <h2 className="mb-space-md text-headline-lg text-on-surface">Ada yang Bisa Kami Bantu?</h2>
      <form className="space-y-space-md" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
          <FormField variant="outlined" label="Nama Lengkap" htmlFor="contact-name">
            <TextInput variant="outlined" id="contact-name" required autoComplete="name" placeholder="Contoh: Budi Santoso" {...bind("name")} />
          </FormField>
          <FormField variant="outlined" label="Email" htmlFor="contact-email">
            <TextInput
              variant="outlined"
              id="contact-email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@email.com"
              {...bind("email")}
            />
          </FormField>
        </div>
        <FormField variant="outlined" label="Topik Pesan" htmlFor="contact-topic">
          <SelectInput variant="outlined" id="contact-topic" options={TOPIC_OPTIONS} {...bind("topic")} />
        </FormField>
        <FormField variant="outlined" label="Pesan" htmlFor="contact-message">
          <TextArea
            variant="outlined"
            id="contact-message"
            rows={5}
            required
            placeholder="Tuliskan pertanyaan atau kebutuhan Anda selengkap mungkin..."
            {...bind("message")}
          />
        </FormField>
        <Button type="submit" fullWidth icon="send">
          Kirim Pesan
        </Button>
      </form>
    </Card>
  );
}
