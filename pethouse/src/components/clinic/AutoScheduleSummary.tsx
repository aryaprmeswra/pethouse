import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import type { Specialist } from "@/types";

interface AutoScheduleSummaryProps {
  dateLabel: string;
  time: string;
  specialist: Specialist;
  onEdit: () => void;
}

/**
 * Baris ringkas untuk jalur Konsultasi Cepat: jadwal & dokter sudah terisi otomatis, jadi tidak
 * perlu ditampilkan sebagai formulir besar. Progressive disclosure — detail lengkap (ScheduleSelector)
 * hanya muncul kalau pengguna benar-benar ingin mengubahnya lewat tombol "Ubah".
 */
export function AutoScheduleSummary({ dateLabel, time, specialist, onEdit }: AutoScheduleSummaryProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-space-md rounded-xl bg-secondary/10 p-space-md sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-on-secondary">
          <Icon name="bolt" className="text-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Avatar image={specialist.avatar} name={specialist.name} size="sm" />
          <div>
            <p className="text-body-bold text-on-surface">
              {dateLabel} • {time}
            </p>
            <p className="text-label-sm text-on-surface-variant">
              Bersama {specialist.name} (dokter tercepat tersedia)
            </p>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="flex items-center gap-1 whitespace-nowrap rounded-full bg-surface-container-lowest px-3 py-1.5 text-label-md font-bold text-primary shadow-sm transition-colors hover:bg-surface-container"
      >
        <Icon name="edit" className="text-sm" />
        Ubah Jadwal
      </button>
    </div>
  );
}
