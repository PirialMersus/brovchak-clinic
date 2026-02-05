"use client";

import { SITE_INFO, CONTACT_INFO, LOCATIONS, PAYMENT_INFO } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
    { id: "services", label: "Послуги" },
    { id: "team", label: "Команда" },
    { id: "reviews", label: "Відгуки" },
    { id: "contacts", label: "Контакти" },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                {/* Column 1: Logo & Tagline */}
                <div className={styles.column}>
                    <div className={styles.logo}>
                        <span className={styles.logoIcon}>🦷</span>
                        <div className={styles.logoText}>
                            <span className={styles.logoName}>{SITE_INFO.name}</span>
                            <span className={styles.logoTagline}>Family Dental Care</span>
                        </div>
                    </div>
                    <p className={styles.tagline}>{SITE_INFO.tagline}</p>
                </div>

                {/* Column 2: Quick Links */}
                <div className={styles.column}>
                    <h4>Навігація</h4>
                    <nav className={styles.links}>
                        {QUICK_LINKS.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollToSection(link.id)}
                                className={styles.link}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Column 3: Contacts */}
                <div className={styles.column}>
                    <h4>Контакти</h4>
                    <div className={styles.contacts}>
                        <a href={`tel:${CONTACT_INFO.phone}`} className={styles.contact}>
                            <span className={styles.contactIcon}>📞</span>
                            {CONTACT_INFO.phoneDisplay}
                        </a>
                        <a href={`mailto:${CONTACT_INFO.email}`} className={styles.contact}>
                            <span className={styles.contactIcon}>📧</span>
                            {CONTACT_INFO.email}
                        </a>
                        <a href={`https://t.me/${CONTACT_INFO.telegram}`} className={styles.contact}>
                            <span className={styles.contactIcon}>💬</span>
                            Telegram
                        </a>
                    </div>
                </div>

                {/* Column 4: Social & Payment */}
                <div className={styles.column}>
                    <h4>Соцмережі</h4>
                    <div className={styles.social}>
                        <a href={CONTACT_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="Instagram">
                            <span className={styles.socialIcon}>📸</span>
                        </a>
                        <a href={CONTACT_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="Facebook">
                            <span className={styles.socialIcon}>👥</span>
                        </a>
                        <a href={CONTACT_INFO.social.telegram} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="Telegram">
                            <span className={styles.socialIcon}>✈️</span>
                        </a>
                        <a href={CONTACT_INFO.social.viber} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="Viber">
                            <span className={styles.socialIcon}>💜</span>
                        </a>
                        <a href={CONTACT_INFO.social.youtube} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="YouTube">
                            <span className={styles.socialIcon}>🎥</span>
                        </a>
                        <a href={CONTACT_INFO.social.twitter} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="Twitter">
                            <span className={styles.socialIcon}>🐦</span>
                        </a>
                    </div>

                    <h4 className={styles.paymentTitle}>Реквізити для оплати</h4>
                    <p className={styles.payment}>{PAYMENT_INFO.legalName}</p>
                    <p className={styles.payment}>Monobank: {PAYMENT_INFO.monobank}</p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottom}>
                <div className="container">
                    <p>© {new Date().getFullYear()} {SITE_INFO.name}. Всі права захищено.</p>
                </div>
            </div>
        </footer>
    );
}
