import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { WEEKDAYS } from "@/data/doctors";
import type { Veterinarian } from "@/types";

export function DoctorScheduleTable({ vets }: { vets: readonly Veterinarian[] }) {
  return (
    <Card radius="3xl" padding="none" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <caption className="sr-only">Jadwal praktik mingguan dokter hewan</caption>
          <thead>
            <tr className="bg-surface-container-low text-label-md uppercase tracking-wider text-on-surface-variant">
              <th scope="col" className="px-space-md py-space-sm font-bold">
                Dokter
              </th>
              <th scope="col" className="px-space-md py-space-sm font-bold">
                Jam Praktik
              </th>
              {WEEKDAYS.map((day) => (
                <th key={day} scope="col" className="px-2 py-space-sm text-center font-bold">
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {vets.map((vet) => (
              <tr key={vet.id} className="transition-colors hover:bg-surface-container-low/60">
                <th scope="row" className="px-space-md py-space-md">
                  <span className="block text-body-bold text-on-surface">{vet.name}</span>
                  <span className="text-label-md font-normal text-outline">{vet.specialty}</span>
                </th>
                <td className="whitespace-nowrap px-space-md py-space-md text-body-md text-on-surface-variant">
                  {vet.practiceHours} WIB
                </td>
                {WEEKDAYS.map((day) => {
                  const isPracticing = vet.practiceDays.includes(day);
                  return (
                    <td key={day} className="px-2 py-space-md text-center">
                      {isPracticing ? (
                        <Icon name="check_circle" filled className="text-xl text-secondary" />
                      ) : (
                        <span className="text-outline-variant" aria-label="Tidak praktik">
                          —
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
