"use client";

import { motion } from "framer-motion";
import Card from "../ui/Card";
import { LOCATIONS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CONTACT_INFO } from "@/lib/constants";
import styles from "./LocationSection.module.css";

export default function LocationSection() {
    return (
        <section id="contacts" className="section">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2>Наші офіси</h2>
                    <p className="text-large">
                        Дві клініки в центрі Києва – обирайте найзручнішу для вас
                    </p>
                </motion.div>

                <motion.div
                    className={styles.locationContainer}
                    variants={staggerContainer as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {LOCATIONS.map((location) => (
                        <motion.div key={location.id} className={styles.infoCard} variants={fadeInUp as any}>
                            <Card variant="premium" hover={false}>
                                <div className={styles.locationCard}>
                                    <div className={styles.locationInfo}>
                                        <h3>{location.name}</h3>
                                        <div className={styles.address}>
                                            <span className={styles.icon}>📍</span>
                                            <span>{location.address}</span>
                                        </div>
                                        <div className={styles.metro}>
                                            <span className={styles.icon}>🚇</span>
                                            <span>{location.metro}</span>
                                        </div>
                                        <a
                                            href={location.mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={styles.routeButton}
                                        >
                                            Прокласти маршрут →
                                        </a>
                                    </div>

                                    {/* Placeholder for map - you can integrate Google Maps later */}
                                    {/* Google Maps Embed */}
                                    <div className={styles.mapContainer}>
                                        <iframe
                                            src={location.embedUrl}
                                            width="100%"
                                            height="300"
                                            style={{ border: 0, borderRadius: "var(--radius-md)" }}
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title={location.name}
                                        ></iframe>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Contact Info */}
                <motion.div
                    className={styles.contactInfo}
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <div className={styles.contactGrid}>
                        <div className={styles.contactItem}>
                            <span className={styles.contactIcon}>📞</span>
                            <div>
                                <h4>Телефон</h4>
                                <a href={`tel:${CONTACT_INFO.phone}`}>
                                    {CONTACT_INFO.phoneDisplay}
                                </a>
                            </div>
                        </div>

                        <div className={styles.contactItem}>
                            <span className={styles.contactIcon}>📧</span>
                            <div>
                                <h4>Email</h4>
                                <a href={`mailto:${CONTACT_INFO.email}`}>
                                    {CONTACT_INFO.email}
                                </a>
                            </div>
                        </div>

                        <div className={styles.contactItem}>
                            <span className={styles.contactIcon}>💬</span>
                            <div>
                                <h4>Telegram</h4>
                                <a href={`https://t.me/${CONTACT_INFO.telegram}`}>
                                    {CONTACT_INFO.telegramDisplay}
                                </a>
                            </div>
                        </div>

                        <div className={styles.contactItem}>
                            <span className={styles.contactIcon}>⏰</span>
                            <div>
                                <h4>Графік роботи</h4>
                                <p>Пн-Пт: {CONTACT_INFO.schedule.weekdays}</p>
                                <p>Сб-Нд: {CONTACT_INFO.schedule.weekend}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
