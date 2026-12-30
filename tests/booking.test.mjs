import test from "node:test";
import assert from "node:assert/strict";
import {
  bookingDraft,
  availableTimes,
  normalizePhone,
  kyivDate,
  telegram,
} from "../lib/booking.mjs";
const services = ["Консультація", "Гігієна"],
  details = { name: "Тест Олена", phone: "+380 (67) 123 45 67", service: services[0] };
for (const input of ["0671234567", "+380 67 123 45 67", "380671234567", "(067) 123-45-67"]) {
  test(`format ${input}`, () => assert.equal(normalizePhone(input), "+380671234567"));
}
for (const input of ["+1234567890", "0", "abc0671234567", "", "+3806712345678"]) {
  test(`reject ${input}`, () => assert.equal(normalizePhone(input), null));
}
test("Kyiv date", () => assert.equal(kyivDate(new Date("2026-12-30T22:00:00Z")), "2026-12-31"));
test("weekday", () =>
  assert.deepEqual(
    [availableTimes("2026-12-31").length, availableTimes("2026-12-31").at(-1)],
    [24, "20:30"],
  ));
test("Saturday", () => assert.equal(availableTimes("2027-01-02").at(-1), "14:30"));
test("Sunday", () => assert.equal(availableTimes("2027-01-03").length, 0));
test("invalid date", () => assert.equal(availableTimes("2027-02-31").length, 0));
test("quick booking draft", () => {
  const draft = bookingDraft(details, services);
  const url = new URL(draft.href);
  assert.equal(url.origin + url.pathname, telegram);
  assert.equal(url.searchParams.get("text"), draft.text);
  assert.match(draft.text, /\+380671234567/);
});
test("reject unknown service", () =>
  assert.equal(bookingDraft({ ...details, service: "bad" }, services), null));
test("advanced date/time", () =>
  assert.ok(
    bookingDraft({ ...details, date: "2027-01-02", time: "14:30" }, services, "2027-01-01"),
  ));
test("reject past date", () =>
  assert.equal(
    bookingDraft({ ...details, date: "2026-12-31", time: "14:30" }, services, "2027-01-01"),
    null,
  ));
test("reject Sunday", () =>
  assert.equal(
    bookingDraft({ ...details, date: "2027-01-03", time: "14:30" }, services, "2027-01-01"),
    null,
  ));
test("reject too late Saturday", () =>
  assert.equal(
    bookingDraft({ ...details, date: "2027-01-02", time: "20:30" }, services, "2027-01-01"),
    null,
  ));
test("reject whitespace name", () =>
  assert.equal(bookingDraft({ ...details, name: " " }, services), null));
