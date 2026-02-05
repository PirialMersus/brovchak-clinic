"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Card from "../ui/Card";
import styles from "./TeamSection.module.css";

export default function TeamSection() {
    return (
        <section id="team" className="section bg-light">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-gradient">Наша команда</h2>
                    <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
                        Досвідчені фахівці, які постійно вдосконалюють свої навички та
                        використовують передові технології для вашого здоров'я.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.teamGrid}
                    variants={staggerContainer as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {TEAM.map((doctor: any) => (
                        <motion.div key={doctor.id} variants={fadeInUp as any}>
                            <Card variant="premium" className={styles.doctorCard}>
                                <div className={styles.imageWrapper}>
                                    {doctor.image ? (
                                        <Image
                                            src={doctor.image}
                                            alt={doctor.name}
                                            fill
                                            className={styles.doctorImage}
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                    ) : (
                                        <div className={styles.imagePlaceholder} />
                                    )}
                                    <span className={styles.titleBadge}>{doctor.role}</span>
                                </div>
                                <div className={styles.doctorInfo}>
                                    <h3>{doctor.name}</h3>
                                    <p className={styles.specialization}>{doctor.role}</p>

                                    <div className={styles.stats}>
                                        <div className={styles.statItem}>
                                            <span className={styles.statLabel}>Стаж:</span>
                                            <span className={styles.statValue}>{doctor.experience}</span>
                                        </div>
                                    </div>

                                    <div className={styles.description}>
                                        {doctor.description}
                                    </div>

                                    <div className={styles.badges}>
                                        {doctor.specialties.map((spec: string, idx: number) => (
                                            <span key={idx} className={styles.badge}>
                                                {spec}
                                            </span>
                                        ))}
                                        <span className={`${styles.badge} ${styles.highlightBadge}`}>
                                            {doctor.badge}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
