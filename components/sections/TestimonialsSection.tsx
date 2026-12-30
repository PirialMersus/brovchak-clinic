"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS, TEXT_TESTIMONIALS } from "@/lib/constants";
import { REVIEW_WIDGET } from "@/lib/clinic-content";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Card from "../ui/Card";
import styles from "./TestimonialsSection.module.css";

interface SelectedVideo {
  url: string;
  isShort: boolean;
}

export default function TestimonialsSection() {
  const [selectedVideo, setSelectedVideo] = useState<SelectedVideo | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!selectedVideo) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocus.current?.focus();
    };
  }, [selectedVideo]);
  const [activeTab, setActiveTab] = useState<"video" | "text">("video");

  const handleVideoClick = (review: (typeof TESTIMONIALS)[0]) => {
    previousFocus.current = document.activeElement as HTMLElement;
    setSelectedVideo({
      url: review.videoUrl,
      isShort: review.isShort ?? false,
    });
  };

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <motion.div
          className="text-center mb-xl"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-gradient">Відгуки наших пацієнтів</h2>
          <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Відео з публічних матеріалів клініки та текстові відгуки з вихідної версії сайту.
          </p>
        </motion.div>

        <div className={styles.tabsContainer}>
          <button
            type="button"
            className={`${styles.tabButton} ${activeTab === "video" ? styles.active : ""}`}
            onClick={() => setActiveTab("video")}
          >
            🎥 Відеовідгуки ({TESTIMONIALS.length})
          </button>
          <button
            type="button"
            className={`${styles.tabButton} ${activeTab === "text" ? styles.active : ""}`}
            onClick={() => setActiveTab("text")}
          >
            💬 Текстові відгуки ({TEXT_TESTIMONIALS.length})
          </button>
        </div>

        {activeTab === "video" && (
          <motion.div
            className={styles.reviewsGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {TESTIMONIALS.map((review) => (
              <motion.div key={review.id} variants={fadeInUp}>
                <Card variant="premium" className={styles.reviewCard}>
                  <button
                    type="button"
                    aria-label={`Відкрити відео: ${review.treatment}`}
                    className={styles.videoPreview}
                    onClick={() => handleVideoClick(review)}
                  >
                    <img
                      loading="lazy"
                      src={`https://img.youtube.com/vi/${review.videoId}/hqdefault.jpg`}
                      alt={review.text}
                      className={styles.thumbnail}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        if (!e.currentTarget.src.endsWith("thumbnail.svg"))
                          e.currentTarget.src = "/brovchak-clinic/thumbnail.svg";
                      }}
                    />
                    <div className={styles.playButton}>▶</div>
                    <div className={styles.treatmentBadge}>{review.treatment}</div>
                  </button>
                  <div className={styles.reviewContent}>
                    <p className={styles.reviewText}>"{review.text}"</p>
                    <div className={styles.rating}>★★★★★</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {activeTab === "text" && (
          <>
            <aside className={styles.reviewUpdate} aria-label="Огляд опублікованих відгуків">
              <h3>Відгуки в Google</h3>
              <p>
                <strong>{REVIEW_WIDGET.total} оцінки та відгуки</strong> у віджеті клініки.
              </p>
              <p>
                У трьох додаткових опублікованих текстових відгуках пацієнти позитивно відзначають
                професійність фахівців. Це узагальнення, а не дослівні цитати.
              </p>
              <a href={REVIEW_WIDGET.source} target="_blank" rel="noreferrer">
                Джерело: відгуки на сайті клініки ↗
              </a>
            </aside>
            <motion.div
              className={styles.textReviewsGrid}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {TEXT_TESTIMONIALS.map((review) => (
                <motion.div key={review.id} variants={fadeInUp}>
                  <Card variant="premium" className={styles.textReviewCard}>
                    <div className={styles.textReviewHeader}>
                      <div className={styles.avatar}>{review.name.charAt(0).toUpperCase()}</div>
                      <div className={styles.reviewerInfo}>
                        <h4 className={styles.reviewerName}>{review.name}</h4>
                        <span className={styles.reviewSource}>
                          <span className={styles.googleIcon}>G</span> {review.source}
                        </span>
                      </div>
                      <div className={styles.rating}>★★★★★</div>
                    </div>
                    <p className={styles.textReviewText}>"{review.text}"</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}

        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              className={styles.modalOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVideo(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Відеовідгук"
                className={`${styles.modalContent} ${selectedVideo.isShort ? styles.shortVideo : ""}`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  ref={closeRef}
                  aria-label="Закрити відео"
                  className={styles.closeButton}
                  onClick={() => setSelectedVideo(null)}
                >
                  ✕
                </button>
                <div
                  className={`${styles.videoWrapper} ${selectedVideo.isShort ? styles.shortWrapper : ""}`}
                >
                  <iframe
                    src={selectedVideo.url.replace("www.youtube.com", "www.youtube-nocookie.com")}
                    title="Відеовідгук клініки"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  ></iframe>
                </div>
                <a
                  className={styles.videoFallback}
                  href={selectedVideo.url.replace("/embed/", "/watch?v=")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Якщо відео не відкривається — дивитись на YouTube ↗
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
