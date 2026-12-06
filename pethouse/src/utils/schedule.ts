import type { Weekday } from "@/types";

export const WEEKDAY_NAMES: Record<Weekday, string> = {
  Sen: "Senin",
  Sel: "Selasa",
  Rab: "Rabu",
  Kam: "Kamis",
  Jum: "Jumat",
  Sab: "Sabtu",
  Min: "Minggu",
};

/** ["Sen","Sel","Rab","Kam"] + "09.00 - 17.00" -> "Senin - Kamis (09.00 - 17.00)" */
export function formatPracticeSchedule(days: readonly Weekday[], hours: string): string {
  if (days.length === 0) return `Jadwal belum tersedia`;
  const first = WEEKDAY_NAMES[days[0]];
  const last = WEEKDAY_NAMES[days[days.length - 1]];
  const range = days.length === 1 ? first : `${first} - ${last}`;
  return `${range} (${hours})`;
}
