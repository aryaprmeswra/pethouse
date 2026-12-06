import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, TextArea, TextInput } from "@/components/ui/FormControls";
import { useToast } from "@/context/ToastContext";
import { NOTIFICATION_PREFERENCES } from "@/data/account";
import { useFormFields } from "@/hooks/useFormFields";
import { updateProfile } from "@/services/userService";
import type { UserProfile } from "@/types";

interface ProfileSettingsFormProps {
  userProfile: UserProfile | null;
  onProfileUpdated?: (updated: UserProfile) => void;
}

export function ProfileSettingsForm({ userProfile, onProfileUpdated }: ProfileSettingsFormProps) {
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { bind, values, setField } = useFormFields({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  // Sinkronisasi nilai form setiap kali data profil dari server berubah / selesai dimuat
  useEffect(() => {
    if (!userProfile) return;
    setField("fullName", userProfile.fullName || "");
    setField("email", userProfile.email || "");
    setField("phone", userProfile.phone || "");
    setField("address", userProfile.address || "");
  }, [userProfile, setField]);

  const [preferences, setPreferences] = useState<Record<string, boolean>>(
    Object.fromEntries(
      NOTIFICATION_PREFERENCES.map((preference) => [preference.id, preference.defaultEnabled]),
    ),
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await updateProfile({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        address: values.address,
      });

      const updatedProfile: UserProfile = {
        ...(userProfile ?? { memberSince: "", membershipLabel: "" }),
        fullName: result.user.name,
        email: result.user.email,
        phone: result.user.phone || "",
        address: result.user.address || "",
      };

      setField("fullName", updatedProfile.fullName);
      setField("email", updatedProfile.email);
      setField("phone", updatedProfile.phone);
      setField("address", updatedProfile.address);

      onProfileUpdated?.(updatedProfile);
      showToast("Perubahan profil berhasil disimpan.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      console.error("Failed to update profile:", error);
      showToast(
        message.includes("Email sudah digunakan")
          ? "Email sudah digunakan oleh akun lain."
          : "Gagal menyimpan perubahan profil.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
      <Card radius="3xl" padding="lg" className="space-y-space-md lg:col-span-7">
        <h2 className="text-headline-sm text-on-surface">Data Pribadi</h2>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
          <FormField variant="outlined" label="Nama Lengkap" htmlFor="profile-name">
            <TextInput variant="outlined" id="profile-name" required autoComplete="name" {...bind("fullName")} />
          </FormField>
          <FormField variant="outlined" label="Nomor WhatsApp" htmlFor="profile-phone">
            <TextInput variant="outlined" id="profile-phone" type="tel" required autoComplete="tel" {...bind("phone")} />
          </FormField>
        </div>
        <FormField variant="outlined" label="Email" htmlFor="profile-email">
          <TextInput variant="outlined" id="profile-email" type="email" required autoComplete="email" {...bind("email")} />
        </FormField>
        <FormField variant="outlined" label="Alamat Utama" htmlFor="profile-address">
          <TextArea variant="outlined" id="profile-address" rows={3} required {...bind("address")} />
        </FormField>
        <div className="flex justify-end">
          <Button type="submit" icon="save" disabled={isSubmitting}>
            {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </div>
      </Card>

      <Card radius="3xl" padding="lg" className="space-y-space-sm lg:col-span-5">
        <h2 className="mb-space-sm text-headline-sm text-on-surface">Preferensi Notifikasi</h2>
        {NOTIFICATION_PREFERENCES.map((preference) => (
          <label
            key={preference.id}
            className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface-container-low p-4 transition-colors hover:bg-surface-container"
          >
            <input
              type="checkbox"
              checked={preferences[preference.id]}
              onChange={(event) =>
                setPreferences((previous) => ({ ...previous, [preference.id]: event.target.checked }))
              }
              className="mt-1 rounded accent-secondary"
            />
            <div>
              <p className="text-body-bold text-on-surface">{preference.title}</p>
              <p className="text-label-md text-on-surface-variant">{preference.description}</p>
            </div>
          </label>
        ))}
      </Card>
    </form>
  );
}
