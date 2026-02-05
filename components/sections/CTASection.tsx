"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import Button from "../ui/Button";
import styles from "./CTASection.module.css";

export default function CTASection() {
    const scrollToBooking = () => {
        const hero = document.getElementById("hero");
        if (hero) {
            hero.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className={styles.ctaSection}>
            <div className="container">
                <motion.div
                    className={styles.ctaContent}
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>Готові до ідеальної посмішки?</h2>
                    <p className={styles.subtitle}>
                        Запишіться на безкоштовну консультацію вже сьогодні та отримайте план лікування від наших провідних фахівців.
                    </p>
                    <div className={styles.actions}>
                        <Button
                            variant="primary"
                            size="large"
                            onClick={scrollToBooking}
                        >
                            Записатися на прийом
                        </Button>
                        <div className={styles.phoneLink}>
                            Або зателефонуйте: <a href="tel:+380688200906">+380 68 820 09 06</a>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className={styles.decoration1}></div>
            <div className={styles.decoration2}></div>
        </section>
    );
}
