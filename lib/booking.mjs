export const telegram = "https://t.me/Brovchak_clinic";
export function normalizePhone(input) {
  if (!/^[+0-9\s().-]+$/.test(input)) return null;
  let digits = input.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("0")) digits = `38${digits}`;
  return /^380\d{9}$/.test(digits) ? `+${digits}` : null;
}
export function kyivDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Kyiv",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  return ["year", "month", "day"].map((type) => parts.find((p) => p.type === type).value).join("-");
}
export function availableTimes(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];
  const day = new Date(`${date}T12:00:00Z`);
  if (
    !Number.isFinite(day.getTime()) ||
    day.toISOString().slice(0, 10) !== date ||
    day.getUTCDay() === 0
  )
    return [];
  const hours = day.getUTCDay() === 6 ? 6 : 12;
  return Array.from(
    { length: hours * 2 },
    (_, i) => `${9 + Math.floor(i / 2)}:${i % 2 === 0 ? "00" : "30"}`,
  );
}
export function bookingDraft(data, eligibleServices, minDate = kyivDate()) {
  const name = data.name.trim();
  const phone = normalizePhone(data.phone);
  if (name.length < 2 || name.length > 80 || !phone || !eligibleServices.includes(data.service))
    return null;
  if (data.date || data.time) {
    if (!data.date || data.date < minDate || !availableTimes(data.date).includes(data.time))
      return null;
  }
  const text = [
    `Добрий день! Хочу записатися на прийом.`,
    `Ім'я: ${name}`,
    `Телефон: ${phone}`,
    `Послуга: ${data.service}`,
    data.date ? `Бажані дата й час: ${data.date}, ${data.time}` : null,
  ]
    .filter(Boolean)
    .join("\n");
  const href = new URL(telegram);
  href.searchParams.set("text", text);
  return { text, href: href.toString() };
}
