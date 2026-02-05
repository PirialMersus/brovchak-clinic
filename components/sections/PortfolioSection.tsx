"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import ImageComparison from "../ui/ImageComparison";
import styles from "./PortfolioSection.module.css";

export default function PortfolioSection() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredPortfolio = activeCategory === "all"
        ? PORTFOLIO
        : PORTFOLIO.filter(item => item.category === activeCategory);

    return (
        <section id="portfolio" className="section bg-light">
            <div className="container">
                <motion.div
                    className="text-center mb-xl"
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-gradient">Результати лікування</h2>
                    <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
                        Наші пацієнти до та після лікування. Перетягніть повзунок, щоб порівняти результат.
                    </p>
                </motion.div>

                {/* Categories Filter */}
                <div className={styles.filterContainer}>
                    {PORTFOLIO_CATEGORIES.map((category) => (
                        <button
                            key={category.id}
                            className={`${styles.filterButton} ${activeCategory === category.id ? styles.active : ""
                                }`}
                            onClick={() => setActiveCategory(category.id)}
                        >
                            {category.label}
                        </button>
                    ))}
                </div>

                {/* Portfolio Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        className={styles.portfolioGrid}
                        variants={staggerContainer as any}
                        initial="hidden"
                        animate="visible"
                        layout
                    >
                        {filteredPortfolio.length > 0 ? (
                            filteredPortfolio.map((item) => (
                                <motion.div
                                    key={item.id}
                                    variants={fadeInUp as any}
                                    layout
                                    className={styles.portfolioItem}
                                >
                                    <div className={styles.imageCard}>
                                        {(item as any).isComposite ? (
                                            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-lg">
                                                <img
                                                    src={item.after}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <ImageComparison
                                                beforeImage={item.before}
                                                afterImage={item.after}
                                            />
                                        )}
                                    </div>
                                    <div className={styles.itemInfo}>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className={styles.noResults}>
                                <p>Роботи у цій категорії скоро з'являться.</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
