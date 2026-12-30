export const telegram: string;
export function normalizePhone(input: string): string | null;
export function kyivDate(now?: Date): string;
export function availableTimes(date: string): string[];
export interface BookingDetails {
  name: string;
  phone: string;
  service: string;
  date?: string;
  time?: string;
}
export function bookingDraft(
  data: BookingDetails,
  eligibleServices: readonly string[],
  minDate?: string,
): { text: string; href: string } | null;
