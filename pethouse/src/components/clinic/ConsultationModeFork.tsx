import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

interface ConsultationModeForkProps {
  onFast: () => void;
  onSpecific: () => void;
}

/**
 * Persimpangan pertama di kategori Klinik: alih-alih memaksa pengguna memilih "tipe konsultasi"
 * saat mereka sendiri belum tahu masalah anabulnya, kita pisahkan dua niat yang berbeda secara
 * eksplisit. "Konsultasi Cepat" menghilangkan kebutuhan memilih jenis tindakan sama sekali.
 */
export function ConsultationModeFork({ onFast, onSpecific }: ConsultationModeForkProps) {
  return (
    <div className="grid grid-cols-1 gap-space-md md:grid-cols-5">
      <Card
        radius="2xl"
        padding="lg"
        className="md:col-span-3 flex flex-col justify-between gap-space-md bg-error-container ring-1 ring-error/20"
      >
        <div>
          <div className="mb-space-sm flex h-12 w-12 items-center justify-center rounded-full bg-error text-on-error">
            <Icon name="bolt" className="text-2xl" />
          </div>
          <h2 className="text-headline-md text-on-error-container">
            Belum Tahu Masalahnya? Konsultasi Cepat Saja
          </h2>
          <p className="mt-1.5 text-body-md leading-relaxed text-on-error-container/90">
            Tidak perlu pilih-pilih jenis tindakan. Ceritakan keluhannya langsung ke dokter —
            jadwal &amp; dokter tercepat yang tersedia kami carikan otomatis untuk Anda.
          </p>
        </div>
        <Button variant="danger" size="lg" icon="bolt" fullWidth className="shadow-md" onClick={onFast}>
          Mulai Konsultasi Cepat
        </Button>
      </Card>

      <Card
        radius="2xl"
        padding="lg"
        className="md:col-span-2 flex flex-col justify-between gap-space-md"
      >
        <div>
          <div className="mb-space-sm flex h-12 w-12 items-center justify-center rounded-full bg-surface-container text-secondary">
            <Icon name="checklist" className="text-2xl" />
          </div>
          <h3 className="text-headline-sm text-on-surface">Sudah Tahu Kebutuhan Spesifik?</h3>
          <p className="mt-1.5 text-body-md leading-relaxed text-on-surface-variant">
            Vaksinasi tahunan, scaling gigi, atau perawatan kulit terjadwal — pilih sendiri
            tindakan, tanggal, dan dokternya.
          </p>
        </div>
        <Button variant="tonal" size="md" icon="checklist" fullWidth onClick={onSpecific}>
          Pilih Layanan Spesifik
        </Button>
      </Card>
    </div>
  );
}
