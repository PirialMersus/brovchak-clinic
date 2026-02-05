"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import styles from "./FAQSection.module.css";

export default function FAQSection() {
    const [openId, setOpenId] = useState<number | null>(1); // First one open by default

    const toggleQuestion = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="faq" className="section">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2>Часті питання</h2>
                    <p className="text-large">
                        Відповіді на найпопулярніші запитання наших пацієнтів
                    </p>
                </motion.div>

                <motion.div
                    className={styles.faqList}
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {FAQ.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={fadeInUp as any}
                            className={styles.faqItem}
                        >
                            <button
                                className={`${styles.question} ${openId === item.id ? styles.active : ""
                                    }`}
                                onClick={() => toggleQuestion(item.id)}
                            >
                                <span className={styles.questionText}>{item.question}</span>
                                <span className={styles.icon}>
                                    {openId === item.id ? "−" : "+"}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openId === item.id && (
                                    <motion.div
                                        className={styles.answer}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                    >
                                        <p>{item.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
