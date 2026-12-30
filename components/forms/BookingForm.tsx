"use client";
import { useState, type FormEvent } from "react";
import Button from "../ui/Button";
import { SERVICE_OPTIONS } from "@/lib/constants";
import {
  availableTimes,
  bookingDraft,
  kyivDate,
  normalizePhone,
  type BookingDetails,
} from "@/lib/booking.mjs";
import styles from "./BookingForms.module.css";
export default function BookingForm({ advanced = false }: { advanced?: boolean }) {
  const [details, setDetails] = useState<BookingDetails>({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingDetails, string>>>({});
  const [draft, setDraft] = useState<ReturnType<typeof bookingDraft>>(null);
  const prefix = advanced ? "adv-" : "";
  const times = availableTimes(details.date ?? "");
  function update(key: keyof BookingDetails, value: string) {
    setDetails((previous) => ({
      ...previous,
      [key]: value,
      ...(key === "date" ? { time: "" } : {}),
    }));
    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
      ...(key === "date" ? { time: undefined } : {}),
    }));
  }
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    if (details.name.trim().length < 2 || details.name.trim().length > 80)
      next.name = "Вкажіть ім'я (2–80 символів)";
    if (!normalizePhone(details.phone)) next.phone = "Введіть коректний номер телефону";
    if (!SERVICE_OPTIONS.includes(details.service)) next.service = "Оберіть послугу";
    if (advanced) {
      if (!details.date || details.date < kyivDate() || times.length === 0)
        next.date = "Оберіть робочий день, не раніше сьогодні";
      if (!details.time || !times.includes(details.time)) next.time = "Оберіть час";
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(prefix + first)?.focus();
      return;
    }
    setDraft(
      bookingDraft(
        advanced ? details : { name: details.name, phone: details.phone, service: details.service },
        SERVICE_OPTIONS,
      ),
    );
  }
  function error(key: keyof BookingDetails) {
    return (
      errors[key] && (
        <span id={`${prefix + key}-error`} className={styles.errorText} role="alert">
          {errors[key]}
        </span>
      )
    );
  }
  function inputProps(key: keyof BookingDetails) {
    return {
      id: prefix + key,
      value: details[key] ?? "",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        update(key, e.target.value),
      className: errors[key] ? styles.error : "",
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${prefix + key}-error` : undefined,
      required: true,
    };
  }
  if (draft)
    return (
      <div className={styles.successMessage} role="status">
        <div className={styles.successIcon}>✓</div>
        <h4>Повідомлення підготовлено</h4>
        <p>
          Заявку ще не надіслано. Відкрийте офіційний Telegram, перевірте текст і надішліть його
          самостійно. Час узгоджує адміністратор.
        </p>
        <p className={styles.draftText}>{draft.text}</p>
        <a
          href={draft.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          aria-label="Відкрити Telegram для запису"
        >
          Відкрити Telegram ↗
        </a>
        <Button variant="secondary" size="small" fullWidth onClick={() => setDraft(null)}>
          Змінити дані
        </Button>
        <a href="https://brovchak-clinic.com.ua/">Форма на офіційному сайті</a>
      </div>
    );
  return (
    <form className={styles.form} onSubmit={prepare} noValidate>
      <div className={styles.formGroup}>
        <label htmlFor={`${prefix}name`}>Ім'я *</label>
        <input
          {...inputProps("name")}
          type="text"
          autoComplete="given-name"
          maxLength={80}
          placeholder="Ваше ім'я"
        />
        {error("name")}
      </div>
      <div className={styles.formGroup}>
        <label htmlFor={`${prefix}phone`}>Телефон *</label>
        <input
          {...inputProps("phone")}
          type="tel"
          autoComplete="tel"
          placeholder="+380 XX XXX XX XX"
        />
        {error("phone")}
      </div>
      <div className={styles.formGroup}>
        <label htmlFor={`${prefix}service`}>Оберіть послугу *</label>
        <select {...inputProps("service")}>
          <option value="">Оберіть послугу</option>
          {SERVICE_OPTIONS.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {error("service")}
      </div>
      {advanced && (
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor={`${prefix}date`}>Дата *</label>
            <input {...inputProps("date")} min={kyivDate()} type="date" />
            {error("date")}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor={`${prefix}time`}>Час *</label>
            <select {...inputProps("time")}>
              <option value="">Оберіть час</option>
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {error("time")}
          </div>
        </div>
      )}
      <Button type="submit" fullWidth>
        {advanced ? "Підготувати запис на час" : "Записатися на прийом"}
      </Button>
      <p className={styles.privacyNote}>
        Демонстраційна форма портфоліо. Дані передаються до Telegram лише після вашого переходу;
        запис підтверджує клініка.
      </p>
    </form>
  );
}
