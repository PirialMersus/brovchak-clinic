"use client";

import { SITE_INFO, CONTACT_INFO, PAYMENT_INFO } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
  { id: "services", label: "Послуги" },
  { id: "team", label: "Команда" },
  { id: "testimonials", label: "Відгуки" },
  { id: "contacts", label: "Контакти" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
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

        <div className={styles.column}>
          <h4>Навігація</h4>
          <nav className={styles.links}>
            {QUICK_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={styles.link}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className={styles.column}>
          <h4>Контакти</h4>
          <div className={styles.contacts}>
            <a href={`tel:${CONTACT_INFO.phone}`} className={styles.contact}>
              <span className={styles.contactIcon}>📞</span>
              <span className={styles.contactValue}>{CONTACT_INFO.phoneDisplay}</span>
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className={styles.contact}>
              <span className={styles.contactIcon}>📧</span>
              <span className={styles.contactValue}>{CONTACT_INFO.email}</span>
            </a>
            <a href="https://t.me/Brovchak_clinic" className={styles.contact}>
              <span className={styles.contactIcon}>💬</span>
              <span className={styles.contactValue}>Telegram</span>
            </a>
          </div>
        </div>

        <div className={styles.column}>
          <h4>Соцмережі</h4>
          <div className={styles.social}>
            <a
              href={CONTACT_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Instagram"
            >
              <span className={styles.socialIcon}>📸</span>
            </a>
            <a
              href={CONTACT_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Facebook"
            >
              <span className={styles.socialIcon}>👥</span>
            </a>
            <a
              href={CONTACT_INFO.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Telegram"
            >
              <span className={styles.socialIcon}>✈️</span>
            </a>
            <a
              href={CONTACT_INFO.social.viber}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Viber"
            >
              <span className={styles.socialIcon}>💜</span>
            </a>
            <a
              href={CONTACT_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="YouTube"
            >
              <span className={styles.socialIcon}>🎥</span>
            </a>
            <a
              href={CONTACT_INFO.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              title="Twitter"
            >
              <span className={styles.socialIcon}>🐦</span>
            </a>
          </div>

          <h4 className={styles.paymentTitle}>Реквізити для оплати</h4>
          <p className={styles.payment}>{PAYMENT_INFO.legalName}</p>
          <p className={styles.payment}>
            <a href="https://brovchak-clinic.com.ua/contacts/">
              Актуальні реквізити на сайті клініки
            </a>
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name} · Незалежний портфолійний проєкт.{" "}
            <a href="https://brovchak-clinic.com.ua/">Офіційний сайт</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
