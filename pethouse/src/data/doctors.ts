import type { SelectOption, Weekday } from "@/types";

export const WEEKDAYS: readonly Weekday[] = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export const WEEKDAY_FILTER_OPTIONS: readonly SelectOption<Weekday | "all">[] = [
  { value: "all", label: "Semua Hari" },
  ...WEEKDAYS.map((day) => ({ value: day, label: day })),
];
