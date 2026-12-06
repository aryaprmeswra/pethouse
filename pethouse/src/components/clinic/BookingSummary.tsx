import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextArea } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { SITE } from "@/constants/site";
import type { DateOption, PetProfile, ServiceCategory, ServicePackage, Specialist } from "@/types";
import { cn } from "@/utils/classNames";
import { formatPackagePrice, formatRupiah } from "@/utils/format";

interface BookingSummaryProps {
  pet: PetProfile | null;
  category: ServiceCategory;
  servicePackage: ServicePackage;
  specialist: Specialist;
  date: DateOption;
  time: string;
  notes: string;
  isScheduleAuto: boolean;
  isFastMode?: boolean;
  isReady: boolean;
  onNotesChange: (notes: string) => void;
  onSubmit: () => void;
}

function SummaryRow({ label, value, valueClassName, isAuto }: { label: string; value: string; valueClassName?: string; isAuto?: boolean }) {
  return <div className="flex items-center justify-between gap-3"><span className="text-label-md text-on-surface-variant">{label}</span><span className="flex max-w-[200px] items-center justify-end gap-1.5 text-right"><span className={cn("truncate text-body-bold text-on-surface", valueClassName)}>{value}</span>{isAuto && <span className="flex items-center gap-0.5 rounded-full bg-secondary/10 px-1.5 py-0.5 text-[10px] font-bold text-secondary"><Icon name="bolt" className="text-[11px]" /> Auto</span>}</span></div>;
}

export function BookingSummary({ pet, category, servicePackage, specialist, date, time, notes, isScheduleAuto, isFastMode = false, isReady, onNotesChange, onSubmit }: BookingSummaryProps) {
  return <div className="sticky top-28 space-y-space-md lg:col-span-4"><Card padding="lg" className="shadow-md"><div className="mb-space-md flex items-center justify-between border-b border-outline-variant/30 pb-space-md"><div><span className="text-label-sm font-bold uppercase tracking-wider text-primary">Ringkasan Pesanan</span><h3 className="text-headline-md text-on-surface">Tiket Reservasi</h3></div><IconBadge icon="receipt_long" tone="primaryFixed" size="md" className="p-2" /></div><div className="mb-space-md space-y-2 rounded-xl bg-surface-container-low p-space-md"><SummaryRow label="Pasien Anabul:" value={pet ? pet.name : "Belum dipilih"} valueClassName={pet ? undefined : "text-error"} /><SummaryRow label="Kategori Layanan:" value={category.categoryName} valueClassName="text-primary" /><SummaryRow label="Tindakan / Paket:" value={servicePackage.name} /><SummaryRow label="Tanggal & Jam:" value={`${date.label} • ${time}`} valueClassName="text-secondary" isAuto={isScheduleAuto} /><SummaryRow label={`${category.specialistRole}:`} value={specialist.name} isAuto={isScheduleAuto} /></div>{isScheduleAuto && <p className="mb-space-md flex items-start gap-1.5 rounded-xl bg-secondary/10 px-space-md py-2 text-label-sm leading-relaxed text-secondary"><Icon name="info" className="mt-0.5 text-sm shrink-0" />Jadwal & dokter dipilih otomatis. Gulir ke Langkah 3 jika ingin mengubahnya.</p>}<div className="mb-space-md"><label htmlFor="special-notes" className="mb-1.5 block text-label-md uppercase tracking-wider text-on-surface-variant">Catatan Khusus Anabul</label><TextArea id="special-notes" variant="muted" rows={3} value={notes} onChange={(event) => onNotesChange(event.target.value)} placeholder={`Contoh: ${pet?.name ?? "anabul Anda"} agak sensitif...`} className="resize-none" /></div><div className="mb-space-lg space-y-2 text-body-md text-on-surface-variant"><div className="flex justify-between"><span>Total Estimasi</span><span className="text-body-bold text-on-surface">{formatPackagePrice(servicePackage)}</span></div>{isFastMode && <div className="flex items-center justify-between rounded-xl bg-primary/10 px-3 py-2.5"><div><span className="block text-label-sm font-bold uppercase text-primary">DP Reservasi (50%)</span><span className="text-label-sm text-on-surface-variant">Untuk kode on-the-spot</span></div><span className="text-headline-sm font-extrabold text-primary">{formatRupiah(servicePackage.price / 2)}</span></div>}<div className="flex justify-between border-t border-outline-variant/30 pt-3"><span>Sisa pembayaran offline</span><span className="text-body-bold text-on-surface">{isFastMode ? formatRupiah(servicePackage.price / 2) : "Dibayar di kasir"}</span></div></div><Button size="lg" fullWidth icon={isReady ? "check_circle" : "arrow_upward"} className={cn("py-4 duration-150", !isReady && "opacity-60 saturate-50")} onClick={onSubmit}>{isReady ? "Lanjutkan Reservasi" : "Pilih Pasien Dulu"}</Button><div className="mt-space-md flex items-center justify-center gap-2 text-label-sm text-outline"><Icon name="lock" className="text-sm text-secondary" /><span>Konfirmasi reservasi ditampilkan setelah proses selesai</span></div></Card><Card padding="md" className="flex items-center gap-3"><IconBadge icon="call" tone="errorContainer" size="md" shape="circle" /><div><p className="text-body-bold text-on-surface">Butuh bantuan?</p><p className="text-label-sm text-on-surface-variant">Hubungi <a href={SITE.emergencyPhone.href} className="text-primary hover:underline">tim PetHouse</a>.</p></div></Card></div>;
}
