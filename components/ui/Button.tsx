"use client";

import { motion } from "framer-motion";
import { buttonHover } from "@/lib/animations";
import styles from "./Button.module.css";

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "secondary" | "outline";
    size?: "small" | "medium" | "large";
    fullWidth?: boolean;
    disabled?: boolean;
    className?: string;
}

export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    size = "medium",
    fullWidth = false,
    disabled = false,
    className = "",
}: ButtonProps) {
    const buttonClass = `${styles.btn} ${styles[`btn-${variant}`]} ${styles[`btn-${size}`]} ${fullWidth ? styles.fullWidth : ""
        } ${className}`;

    return (
        <motion.button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={buttonClass}
            variants={buttonHover as any}
            initial="rest"
            whileHover={!disabled ? "hover" : undefined}
            whileTap={!disabled ? "tap" : undefined}
        >
            {children}
        </motion.button>
    );
}
