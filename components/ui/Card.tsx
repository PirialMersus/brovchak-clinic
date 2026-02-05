"use client";

import { motion } from "framer-motion";
import { cardHover } from "@/lib/animations";
import styles from "./Card.module.css";

interface CardProps {
    children: React.ReactNode;
    variant?: "default" | "premium" | "glass";
    hover?: boolean;
    className?: string;
}

export default function Card({
    children,
    variant = "default",
    hover = true,
    className = "",
}: CardProps) {
    const cardClass = `${styles.card} ${styles[`card-${variant}`]} ${className}`;

    if (hover) {
        return (
            <motion.div
                className={cardClass}
                variants={cardHover as any}
                initial="rest"
                whileHover="hover"
            >
                {children}
            </motion.div>
        );
    }

    return <div className={cardClass}>{children}</div>;
}
