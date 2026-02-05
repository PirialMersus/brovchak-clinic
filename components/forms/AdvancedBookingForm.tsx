"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../ui/Button";
import { SERVICE_OPTIONS } from "@/lib/constants";
import styles from "./BookingForms.module.css";

const advancedBookingSchema = z.object({
    name: z.string().min(2, "Ім'я повинно містити мінімум 2 символи"),
    phone: z
        .string()
        .regex(/^(\+380|380|0)\d{9}$/, "Введіть коректний номер телефону"),
    service: z.string().min(1, "Оберіть послугу"),
    date: z.string().min(1, "Оберіть дату"),
    time: z.string().min(1, "Оберіть час"),
});

type AdvancedBookingForm = z.infer<typeof advancedBookingSchema>;

const TIME_SLOTS = [
    "9:00", "9:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
    "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
];

export default function AdvancedBookingForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<AdvancedBookingForm>({
        resolver: zodResolver(advancedBookingSchema),
    });

    const onSubmit = async (data: AdvancedBookingForm) => {
        setIsSubmitting(true);

        try {
            // Create message for Telegram
            const message = `🦷 Запис на прийом%0A%0A👤 Ім'я: ${encodeURIComponent(data.name)}%0A📞 Телефон: ${encodeURIComponent(data.phone)}%0A🩺 Послуга: ${encodeURIComponent(data.service)}%0A📅 Дата: ${encodeURIComponent(data.date)}%0A⏰ Час: ${encodeURIComponent(data.time)}`;

            // Open Telegram with pre-filled message
            window.open(`https://t.me/Brovchak_clinic?text=${message}`, "_blank");

            setIsSuccess(true);
            reset();
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Помилка при відправці. Спробуйте ще раз або зателефонуйте нам.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Get minimum date (tomorrow)
    const getMinDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split("T")[0];
    };

    if (isSuccess) {
        return (
            <div className={styles.successMessage}>
                <div className={styles.successIcon}>✓</div>
                <h4>Дякуємо за заявку!</h4>
                <p>
                    Ми зв'яжемося з вами для підтвердження запису на обраний час.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <div className={styles.formGroup}>
                <label htmlFor="adv-name">Ім'я *</label>
                <input
                    id="adv-name"
                    type="text"
                    placeholder="Ваше ім'я"
                    {...register("name")}
                    className={errors.name ? styles.error : ""}
                />
                {errors.name && (
                    <span className={styles.errorText}>{errors.name.message}</span>
                )}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="adv-phone">Телефон *</label>
                <input
                    id="adv-phone"
                    type="tel"
                    placeholder="+380 XX XXX XX XX"
                    {...register("phone")}
                    className={errors.phone ? styles.error : ""}
                />
                {errors.phone && (
                    <span className={styles.errorText}>{errors.phone.message}</span>
                )}
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="adv-service">Оберіть послугу *</label>
                <select
                    id="adv-service"
                    {...register("service")}
                    className={errors.service ? styles.error : ""}
                >
                    <option value="">Оберіть послугу</option>
                    {SERVICE_OPTIONS.map((service) => (
                        <option key={service} value={service}>
                            {service}
                        </option>
                    ))}
                </select>
                {errors.service && (
                    <span className={styles.errorText}>{errors.service.message}</span>
                )}
            </div>

            <div className={styles.formRow}>
                <div className={styles.formGroup}>
                    <label htmlFor="date">Дата *</label>
                    <input
                        id="date"
                        type="date"
                        min={getMinDate()}
                        {...register("date")}
                        className={errors.date ? styles.error : ""}
                    />
                    {errors.date && (
                        <span className={styles.errorText}>{errors.date.message}</span>
                    )}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="time">Час *</label>
                    <select
                        id="time"
                        {...register("time")}
                        className={errors.time ? styles.error : ""}
                    >
                        <option value="">Оберіть час</option>
                        {TIME_SLOTS.map((time) => (
                            <option key={time} value={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                    {errors.time && (
                        <span className={styles.errorText}>{errors.time.message}</span>
                    )}
                </div>
            </div>

            <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Відправка..." : "Забронювати час"}
            </Button>

            <p className={styles.privacyNote}>
                Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
            </p>
        </form>
    );
}
