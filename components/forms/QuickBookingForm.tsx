"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../ui/Button";
import { SERVICE_OPTIONS } from "@/lib/constants";
import styles from "./BookingForms.module.css";

const quickBookingSchema = z.object({
    name: z.string().min(2, "Ім'я повинно містити мінімум 2 символи"),
    phone: z
        .string()
        .regex(/^(\+380|380|0)\d{9}$/, "Введіть коректний номер телефону"),
    service: z.string().min(1, "Оберіть послугу"),
});

type QuickBookingForm = z.infer<typeof quickBookingSchema>;

export default function QuickBookingForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<QuickBookingForm>({
        resolver: zodResolver(quickBookingSchema),
    });

    const onSubmit = async (data: QuickBookingForm) => {
        setIsSubmitting(true);

        try {
            // Create message for Telegram
            const message = `🦷 Запис на прийом%0A%0A👤 Ім'я: ${encodeURIComponent(data.name)}%0A📞 Телефон: ${encodeURIComponent(data.phone)}%0A🩺 Послуга: ${encodeURIComponent(data.service)}`;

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

    if (isSuccess) {
        return (
            <div className={styles.successMessage}>
                <div className={styles.successIcon}>✓</div>
                <h4>Дякуємо за заявку!</h4>
                <p>Ми зв'яжемося з вами найближчим часом для підтвердження запису.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <div className={styles.formGroup}>
                <label htmlFor="name">Ім'я *</label>
                <input
                    id="name"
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
                <label htmlFor="phone">Телефон *</label>
                <input
                    id="phone"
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
                <label htmlFor="service">Оберіть послугу *</label>
                <select
                    id="service"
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

            <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Відправка..." : "Записатися на прийом"}
            </Button>

            <p className={styles.privacyNote}>
                Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
            </p>
        </form>
    );
}
