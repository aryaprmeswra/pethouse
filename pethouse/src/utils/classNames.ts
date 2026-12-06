type ClassValue = string | false | null | undefined;

/** Menggabungkan class secara kondisional. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
