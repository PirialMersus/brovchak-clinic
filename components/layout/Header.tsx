"use client";

import { useState, useEffect, useRef } from "react";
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
  const barRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const updateHeight = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        `${bar.getBoundingClientRect().height}px`,
      );
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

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
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.headerInner}>
        <div className={`container ${styles.headerContainer}`} ref={barRef} data-header-bar>
          <a href="#hero" className={styles.logo}>
            <span className={styles.logoIcon}>🦷</span>
            <div className={styles.logoText}>
              <span className={styles.logoName}>{SITE_INFO.name}</span>
              <span className={styles.logoTagline}>Family Dental Care</span>
            </div>
          </a>

          <nav className={styles.nav}>
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={styles.navLink}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className={styles.headerActions}>
            <a href={`tel:${CONTACT_INFO.phone}`} className={styles.phoneLink}>
              <span className={styles.phoneIcon}>📞</span>
              <span className={styles.phoneNumber}>{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <Button onClick={() => handleNavClick("hero")}>Записатися</Button>
          </div>

          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={isMobileMenuOpen}
          >
            <span className={styles.hamburger}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>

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
                    type="button"
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={styles.mobileNavLink}
                  >
                    {link.label}
                  </button>
                ))}
                <a href={`tel:${CONTACT_INFO.phone}`} className={styles.mobilePhoneLink}>
                  📞 {CONTACT_INFO.phoneDisplay}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
