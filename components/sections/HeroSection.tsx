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
  { icon: "⏰", text: "Гарантії клініки" },
  { icon: "🔬", text: "Лікування під мікроскопом" },
  { icon: "😊", text: "Знеболення" },
  { icon: "💰", text: "Доступні ціни" },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<"quick" | "advanced">("quick");

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <motion.div
          className={styles.heroContent}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.heroText}>
            <motion.h1 variants={fadeInUp} className={styles.heroTitle}>
              Сімейна стоматологія <br />
              <span className="text-gradient">Brovchak Dental</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={styles.heroSubtitle}>
              {SITE_INFO.description}
            </motion.p>

            <motion.div variants={fadeInUp} className={styles.trustBadges}>
              {TRUST_BADGES.map((badge) => (
                <div key={badge.text} className={styles.badge}>
                  <span className={styles.badgeIcon}>{badge.icon}</span>
                  <span className={styles.badgeText}>{badge.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className={styles.heroActions}>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "tel:+380688200906")}
              >
                📞 Консультація
              </Button>
              <a href="#portfolio" className="btn btn-outline">
                Переглянути роботи клініки
              </a>
            </motion.div>
          </div>

          <motion.div variants={fadeInUp} className={styles.bookingFormContainer}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>Записатися онлайн</h3>

              <div className={styles.tabToggle}>
                <button
                  type="button"
                  className={`${styles.tabButton} ${activeTab === "quick" ? styles.active : ""}`}
                  onClick={() => setActiveTab("quick")}
                >
                  Швидкий запис
                </button>
                <button
                  type="button"
                  className={`${styles.tabButton} ${activeTab === "advanced" ? styles.active : ""}`}
                  onClick={() => setActiveTab("advanced")}
                >
                  Обрати дату/час
                </button>
              </div>

              <div className={styles.formContent}>
                {activeTab === "quick" ? <QuickBookingForm /> : <AdvancedBookingForm />}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.bgGradient}></div>
    </section>
  );
}
