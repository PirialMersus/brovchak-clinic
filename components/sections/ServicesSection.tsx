"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { PRICE_GROUPS } from "@/lib/clinic-content";
import { fadeInUp } from "@/lib/animations";
import Card from "../ui/Card";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof SERVICES>("consultations");

  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="text-center mb-xl"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-gradient">Наші послуги</h2>
          <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Ми надаємо повний спектр стоматологічних послуг для всієї родини, використовуючи сучасне
            обладнання та преміальні матеріали.
          </p>
        </motion.div>

        <div className={styles.servicesContainer}>
          <div className={styles.categoryNav}>
            {Object.entries(SERVICES).map(([key, category]) => (
              <button
                type="button"
                key={key}
                className={`${styles.categoryButton} ${
                  activeCategory === key ? styles.active : ""
                }`}
                aria-pressed={activeCategory === key}
                onClick={() => setActiveCategory(key as keyof typeof SERVICES)}
              >
                {category.title}
              </button>
            ))}
          </div>

          <div className={styles.contentArea}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className={styles.servicesGrid}
              >
                {activeCategory &&
                  SERVICES[activeCategory as keyof typeof SERVICES].items.map(
                    (item: string, index: number) => (
                      <motion.div
                        key={item}
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card variant="premium" className={styles.serviceCard}>
                          <div className={styles.serviceContent}>
                            <span className={styles.serviceIcon}>✓</span>
                            <span className={styles.serviceText}>{item}</span>
                          </div>
                        </Card>
                      </motion.div>
                    ),
                  )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <details className={styles.priceDetails}>
          <summary>Орієнтовні ціни на популярні послуги</summary>
          <p>
            Прейскурант клініки станом на 30.12.2026. Остаточну вартість підтверджує лікар після
            огляду.
          </p>
          <div className={styles.priceGroups}>
            {PRICE_GROUPS.map(({ title, rows }) => (
              <details
                key={title}
                className={styles.priceGroup}
                open={title === "Гігієна та відбілювання"}
              >
                <summary>{title}</summary>
                <dl>
                  {rows.map(({ name, price }) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{price ? `${price} грн` : "Уточнюйте"}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
          <p>Позиції без ціни або із суперечливим значенням у джерелі потребують уточнення.</p>
          <a href="https://brovchak-clinic.com.ua/cini/">
            Джерело та повний актуальний прейскурант ↗
          </a>
        </details>
      </div>
    </section>
  );
}
