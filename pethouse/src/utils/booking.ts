import { padTwoDigits } from "./format";

/** Contoh hasil: PTH-20251028-089 */
export function generateBookingCode(date: Date = new Date()): string {
  const datePart = `${date.getFullYear()}${padTwoDigits(date.getMonth() + 1)}${padTwoDigits(date.getDate())}`;
  const sequence = Math.floor(Math.random() * 900 + 100);
  return `PTH-${datePart}-${sequence}`;
}

/** Contoh hasil: PH-20251028-1042 */
export function generateOrderCode(date: Date = new Date()): string {
  const datePart = `${date.getFullYear()}${padTwoDigits(date.getMonth() + 1)}${padTwoDigits(date.getDate())}`;
  const sequence = Math.floor(Math.random() * 9000 + 1000);
  return `PH-${datePart}-${sequence}`;
}
