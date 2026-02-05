"use client";

import { motion } from "framer-motion";
import Card from "../ui/Card";
import { WHYUS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import styles from "./WhyUsSection.module.css";

export default function WhyUsSection() {
    return (
        <section id="why-us" className="section">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2>Чому обирають Brovchak Dental?</h2>
                    <p className="text-large" style={{ maxWidth: "600px", margin: "0 auto" }}>
                        Ми поєднуємо професіоналізм, сучасне обладнання та індивідуальний
                        підхід до кожного пацієнта
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={staggerContainer as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {WHYUS.map((item) => (
                        <motion.div key={item.id} variants={fadeInUp as any}>
                            <Card variant="premium">
                                <div className={styles.card}>
                                    <div className={styles.icon}>{item.icon}</div>
                                    <h4 className={styles.title}>{item.title}</h4>
                                    <p className={styles.description}>{item.description}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
