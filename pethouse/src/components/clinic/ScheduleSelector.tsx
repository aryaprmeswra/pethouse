import { Avatar } from "@/components/ui/Avatar";
import { ChoiceChip } from "@/components/ui/ChoiceChip";
import { Icon } from "@/components/ui/Icon";
import { SelectableCard } from "@/components/ui/SelectableCard";
import type { DateOption, Specialist } from "@/types";
import { cn } from "@/utils/classNames";

const SECTION_LABEL = "block text-label-md uppercase tracking-wider text-on-surface-variant";

interface ScheduleSelectorProps {
  dateId: string;
  time: string;
  specialistId: string;
  specialistRoleLabel: string;
  specialists: readonly Specialist[];
  dateOptions?: readonly DateOption[];
  timeSlots?: readonly { time: string; available: boolean }[];
  onDateChange: (dateId: string) => void;
  onTimeChange: (time: string) => void;
  onSpecialistChange: (specialistId: string) => void;
  isBoarding?: boolean;
  checkoutDateId?: string;
  onCheckoutDateChange?: (dateId: string) => void;
}

export function ScheduleSelector({
  dateId,
  time,
  specialistId,
  specialistRoleLabel,
  specialists,
  dateOptions = [],
  timeSlots = [],
  onDateChange,
  onTimeChange,
  onSpecialistChange,
  isBoarding = false,
  checkoutDateId,
  onCheckoutDateChange,
}: ScheduleSelectorProps) {
  return (
    <>
      <div className="mb-space-lg grid grid-cols-1 gap-space-lg md:grid-cols-2">
        <div>
          <span className={cn(SECTION_LABEL, "mb-2")}>Pilih Tanggal Kedatangan</span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {dateOptions.map((option) => {
              const isSelected = option.id === dateId;
              const mutedText = isSelected ? "opacity-80" : "text-on-surface-variant";

              return (
                <ChoiceChip
                  key={option.id}
                  selected={isSelected}
                  onSelect={() => onDateChange(option.id)}
                  className="rounded-xl p-3"
                >
                  <span className={cn("block text-label-sm uppercase", mutedText)}>{option.weekday}</span>
                  <span className="block text-headline-md">{option.day}</span>
                  <span className={cn("block text-label-sm", !isSelected && "text-on-surface-variant")}>
                    {option.month}
                  </span>
                </ChoiceChip>
              );
            })}
          </div>
        </div>

        {isBoarding && onCheckoutDateChange && (
          <div>
            <span className={cn(SECTION_LABEL, "mb-2")}>Pilih Tanggal Pulang</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {dateOptions.map((option) => (
                <ChoiceChip key={option.id} selected={option.id === checkoutDateId} onSelect={() => onCheckoutDateChange(option.id)} className="rounded-xl p-3">
                  <span className="block text-label-sm uppercase">{option.weekday}</span>
                  <span className="block text-headline-md">{option.day}</span>
                  <span className="block text-label-sm">{option.month}</span>
                </ChoiceChip>
              ))}
            </div>
          </div>
        )}

        <div>
          <span className={cn(SECTION_LABEL, "mb-2")}>Slot Jam Tersedia</span>
          {timeSlots.length === 0 ? (
            <p className="text-body-md text-on-surface-variant">Tidak ada slot tersedia untuk tanggal ini.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <ChoiceChip
                  key={slot.time}
                  selected={slot.time === time}
                  disabled={!slot.available}
                  onSelect={() => onTimeChange(slot.time)}
                  className="rounded-lg px-3 py-2 text-body-bold"
                >
                  {slot.time}
                </ChoiceChip>
              ))}
            </div>
          )}
        </div>
      </div>

      <div>
        <span className={cn(SECTION_LABEL, "mb-space-sm")}>{specialistRoleLabel}</span>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
          {specialists.map((specialist) => {
            const isSelected = specialist.id === specialistId;

            return (
              <SelectableCard
                key={specialist.id}
                accent="secondary"
                selected={isSelected}
                onSelect={() => onSpecialistChange(specialist.id)}
                className="flex items-center gap-3"
              >
                <Avatar image={specialist.avatar} name={specialist.name} />
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-title-md text-on-surface">{specialist.name}</h4>
                  <p
                    className={cn(
                      "truncate text-body-md",
                      isSelected ? "text-secondary" : "text-on-surface-variant",
                    )}
                  >
                    {specialist.role}
                  </p>
                  <span className="mt-0.5 flex items-center gap-1 text-label-sm text-outline">
                    <Icon name="star" className="text-xs text-secondary" /> {specialist.ratingLabel}
                  </span>
                </div>
              </SelectableCard>
            );
          })}
        </div>
      </div>
    </>
  );
}