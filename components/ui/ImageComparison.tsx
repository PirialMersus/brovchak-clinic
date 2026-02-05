"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import styles from "./ImageComparison.module.css";

interface ImageComparisonProps {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
}

export default function ImageComparison({
    beforeImage,
    afterImage,
    beforeLabel = "До",
    afterLabel = "Після",
}: ImageComparisonProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback(
        (clientX: number) => {
            if (!isDragging || !containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
            setSliderPosition(position);
        },
        [isDragging]
    );

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener("mousemove", onMouseMove);
            window.addEventListener("touchmove", onTouchMove);
            window.addEventListener("mouseup", () => setIsDragging(false));
            window.addEventListener("touchend", () => setIsDragging(false));
        }

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("mouseup", () => setIsDragging(false));
            window.removeEventListener("touchend", () => setIsDragging(false));
        };
    }, [isDragging]);

    return (
        <div
            ref={containerRef}
            className={styles.container}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
        >
            <div
                className={styles.afterImage}
                style={{
                    backgroundImage: `url(${afterImage})`,
                    // Using a placeholder background color if image fails
                    backgroundColor: "#ebebeb",
                }}
            >
                <div className={styles.afterLabel}>{afterLabel}</div>
            </div>

            <div
                className={styles.beforeImage}
                style={{
                    width: `${sliderPosition}%`,
                    backgroundImage: `url(${beforeImage})`,
                    backgroundColor: "#d1d1d1",
                }}
            >
                <div className={styles.beforeLabel}>{beforeLabel}</div>
            </div>

            <div
                className={styles.slider}
                style={{ left: `${sliderPosition}%` }}
            >
                <div className={styles.sliderLine}></div>
                <div className={styles.sliderHandle}>
                    <div className={styles.sliderArrows}>
                        <span>‹</span>
                        <span>›</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
