"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";
import { CONTACT_INFO, SITE_INFO } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import styles from "./Header.module.css";

const NAV_LINKS = [
    { id: "hero", label: "Головна" },
    { id: "why-us", label: "Чому ми" },
    { id: "services", label: "Послуги" },
    { id: "team", label: "Команда" },
    { id: "portfolio", label: "Роботи" },
    { id: "testimonials", label: "Відгуки" },
    { id: "faq", label: "FAQ" },
    { id: "contacts", label: "Контакти" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (sectionId: string) => {
        scrollToSection(sectionId);
        setIsMobileMenuOpen(false);
    };

    return (
        <header
            className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
        >
            <div className={`container ${styles.headerContainer}`}>
                {/* Logo */}
                <div className={styles.logo} onClick={() => handleNavClick("hero")}>
                    <span className={styles.logoIcon}>🦷</span>
                    <div className={styles.logoText}>
                        <span className={styles.logoName}>{SITE_INFO.name}</span>
                        <span className={styles.logoTagline}>Family Dental Care</span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={styles.navLink}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                {/* Phone & CTA */}
                <div className={styles.headerActions}>
                    <a href={`tel:${CONTACT_INFO.phone}`} className={styles.phoneLink}>
                        <span className={styles.phoneIcon}>📞</span>
                        <span className={styles.phoneNumber}>
                            {CONTACT_INFO.phoneDisplay}
                        </span>
                    </a>

                    <Button onClick={() => handleNavClick("hero")}>
                        Записатися
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={styles.mobileMenuButton}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Відкрити меню"
                >
                    <span className={styles.hamburger}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className={styles.mobileMenu}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <nav className={styles.mobileNav}>
                            {NAV_LINKS.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => handleNavClick(link.id)}
                                    className={styles.mobileNavLink}
                                >
                                    {link.label}
                                </button>
                            ))}
                            <a
                                href={`tel:${CONTACT_INFO.phone}`}
                                className={styles.mobilePhoneLink}
                            >
                                📞 {CONTACT_INFO.phoneDisplay}
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
