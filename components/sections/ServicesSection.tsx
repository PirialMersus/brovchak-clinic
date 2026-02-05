"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Card from "../ui/Card";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
    const [activeCategory, setActiveCategory] = useState<string | null>(
        Object.keys(SERVICES)[0]
    );

    return (
        <section id="services" className="section">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-gradient">Наші послуги</h2>
                    <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
                        Ми надаємо повний спектр стоматологічних послуг для всієї родини,
                        використовуючи сучасне обладнання та преміальні матеріали.
                    </p>
                </motion.div>

                <div className={styles.servicesContainer}>
                    {/* Category Navigation (Sidebar/Tabs) */}
                    <div className={styles.categoryNav}>
                        {Object.entries(SERVICES).map(([key, category]) => (
                            <button
                                key={key}
                                className={`${styles.categoryButton} ${activeCategory === key ? styles.active : ""
                                    }`}
                                onClick={() => setActiveCategory(key)}
                            >
                                {category.title}
                            </button>
                        ))}
                    </div>

                    {/* Service Items Grid */}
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
                                                key={index}
                                                variants={fadeInUp as any}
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
                                        )
                                    )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
