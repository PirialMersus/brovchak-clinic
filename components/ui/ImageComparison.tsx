"use client";

import { useState } from "react";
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
  return (
    <div className={styles.container}>
      <input
        aria-label="Порівняти до та після"
        className={styles.range}
        type="range"
        min={0}
        max={100}
        value={sliderPosition}
        onChange={(event) => setSliderPosition(Number(event.target.value))}
      />
      <div
        className={styles.afterImage}
        style={{
          backgroundImage: `url(${afterImage})`,
          backgroundColor: "#ebebeb",
        }}
      >
        <div className={styles.afterLabel}>{afterLabel}</div>
      </div>

      <div
        className={styles.beforeImage}
        style={{
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          backgroundImage: `url(${beforeImage})`,
          backgroundColor: "#d1d1d1",
        }}
      >
        <div className={styles.beforeLabel}>{beforeLabel}</div>
      </div>

      <div className={styles.slider} style={{ left: `${sliderPosition}%` }}>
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
