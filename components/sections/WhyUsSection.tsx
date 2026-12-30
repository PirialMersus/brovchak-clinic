"use client";

import { motion } from "framer-motion";
import Card from "../ui/Card";
import { WHYUS } from "@/lib/constants";
import { GUARANTEE_TERMS } from "@/lib/clinic-content";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import styles from "./WhyUsSection.module.css";

export default function WhyUsSection() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <motion.div
          className="text-center mb-xl"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2>Чому обирають Brovchak Dental?</h2>
          <p className="text-large" style={{ maxWidth: "600px", margin: "0 auto" }}>
            Ми поєднуємо професіоналізм, сучасне обладнання та індивідуальний підхід до кожного
            пацієнта
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {WHYUS.map((item) => (
            <motion.div key={item.id} variants={fadeInUp}>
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
        <details className={styles.guarantees}>
          <summary>Гарантії на стоматологічні роботи</summary>
          <dl>
            {GUARANTEE_TERMS.map(({ name, term }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{term}</dd>
              </div>
            ))}
          </dl>
          <p>
            Гарантійний термін не дорівнює прогнозованому терміну використання. Умови для конкретної
            процедури погоджуються під час консультації.
          </p>
          <a
            href="https://brovchak-clinic.com.ua/chomu-mi-2/garantii/"
            target="_blank"
            rel="noreferrer"
          >
            Джерело: гарантійні умови клініки ↗
          </a>
        </details>
      </div>
    </section>
  );
}
