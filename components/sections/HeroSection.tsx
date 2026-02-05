"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import QuickBookingForm from "@/components/forms/QuickBookingForm";
import AdvancedBookingForm from "@/components/forms/AdvancedBookingForm";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SITE_INFO } from "@/lib/constants";
import styles from "./HeroSection.module.css";

const TRUST_BADGES = [
    { icon: "⏰", text: "Гарантія до 20 років" },
    { icon: "🔬", text: "Лікування під мікроскопом" },
    { icon: "😊", text: "Без болю" },
    { icon: "💰", text: "Доступні ціни" },
];

export default function HeroSection() {
    const [activeTab, setActiveTab] = useState<"quick" | "advanced">("quick");

    return (
        <section id="hero" className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <motion.div
                    className={styles.heroContent}
                    variants={staggerContainer as any}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Left Side - Content */}
                    <div className={styles.heroText}>
                        <motion.h1 variants={fadeInUp as any} className={styles.heroTitle}>
                            Сімейна стоматологія <br />
                            <span className="text-gradient">Brovchak Dental</span>
                        </motion.h1>

                        <motion.p variants={fadeInUp as any} className={styles.heroSubtitle}>
                            {SITE_INFO.description}
                        </motion.p>

                        <motion.div variants={fadeInUp as any} className={styles.trustBadges}>
                            {TRUST_BADGES.map((badge, index) => (
                                <div key={index} className={styles.badge}>
                                    <span className={styles.badgeIcon}>{badge.icon}</span>
                                    <span className={styles.badgeText}>{badge.text}</span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div variants={fadeInUp as any}>
                            <Button variant="secondary" onClick={() => window.location.href = "tel:+380688200906"}>
                                📞 Безкоштовна консультація
                            </Button>
                        </motion.div>
                    </div>

                    {/* Right Side - Booking Form */}
                    <motion.div
                        variants={fadeInUp as any}
                        className={styles.bookingFormContainer}
                    >
                        <div className={styles.formCard}>
                            <h3 className={styles.formTitle}>Записатися онлайн</h3>

                            {/* Tab Toggle */}
                            <div className={styles.tabToggle}>
                                <button
                                    className={`${styles.tabButton} ${activeTab === "quick" ? styles.active : ""
                                        }`}
                                    onClick={() => setActiveTab("quick")}
                                >
                                    Швидкий запис
                                </button>
                                <button
                                    className={`${styles.tabButton} ${activeTab === "advanced" ? styles.active : ""
                                        }`}
                                    onClick={() => setActiveTab("advanced")}
                                >
                                    Обрати дату/час
                                </button>
                            </div>

                            {/* Form Content */}
                            <div className={styles.formContent}>
                                {activeTab === "quick" ? (
                                    <QuickBookingForm />
                                ) : (
                                    <AdvancedBookingForm />
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Background Gradient */}
            <div className={styles.bgGradient}></div>
        </section>
    );
}
