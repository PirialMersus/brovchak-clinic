"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS, TEXT_TESTIMONIALS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Card from "../ui/Card";
import styles from "./TestimonialsSection.module.css";

interface SelectedVideo {
    url: string;
    isShort: boolean;
}

export default function TestimonialsSection() {
    const [selectedVideo, setSelectedVideo] = useState<SelectedVideo | null>(null);
    const [activeTab, setActiveTab] = useState<"video" | "text">("video");

    const handleVideoClick = (review: typeof TESTIMONIALS[0]) => {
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
                    variants={fadeInUp as any}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <h2 className="text-gradient">Відгуки наших пацієнтів</h2>
                    <p className="text-large" style={{ maxWidth: "700px", margin: "0 auto" }}>
                        Понад 1000 задоволених пацієнтів щороку довіряють нам свої посмішки.
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className={styles.tabsContainer}>
                    <button
                        className={`${styles.tabButton} ${activeTab === "video" ? styles.active : ""}`}
                        onClick={() => setActiveTab("video")}
                    >
                        🎥 Відеовідгуки ({TESTIMONIALS.length})
                    </button>
                    <button
                        className={`${styles.tabButton} ${activeTab === "text" ? styles.active : ""}`}
                        onClick={() => setActiveTab("text")}
                    >
                        💬 Текстові відгуки ({TEXT_TESTIMONIALS.length})
                    </button>
                </div>

                {/* Video Reviews */}
                {activeTab === "video" && (
                    <motion.div
                        className={styles.reviewsGrid}
                        variants={staggerContainer as any}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {TESTIMONIALS.map((review) => (
                            <motion.div key={review.id} variants={fadeInUp as any}>
                                <Card variant="premium" className={styles.reviewCard}>
                                    <div
                                        className={styles.videoPreview}
                                        onClick={() => handleVideoClick(review)}
                                    >
                                        <img
                                            src={`https://img.youtube.com/vi/${review.videoId}/maxresdefault.jpg`}
                                            alt={review.text}
                                            className={styles.thumbnail}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${review.videoId}/hqdefault.jpg`;
                                            }}
                                        />
                                        <div className={styles.playButton}>▶</div>
                                        <div className={styles.treatmentBadge}>{review.treatment}</div>
                                    </div>
                                    <div className={styles.reviewContent}>
                                        <p className={styles.reviewText}>"{review.text}"</p>
                                        <div className={styles.rating}>★★★★★</div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                )}

                {/* Text Reviews */}
                {activeTab === "text" && (
                    <motion.div
                        className={styles.textReviewsGrid}
                        variants={staggerContainer as any}
                        initial="hidden"
                        animate="visible"
                    >
                        {TEXT_TESTIMONIALS.map((review) => (
                            <motion.div key={review.id} variants={fadeInUp as any}>
                                <Card variant="premium" className={styles.textReviewCard}>
                                    <div className={styles.textReviewHeader}>
                                        <div className={styles.avatar}>
                                            {review.name.charAt(0).toUpperCase()}
                                        </div>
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
                )}

                {/* Video Modal */}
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
                                className={`${styles.modalContent} ${selectedVideo.isShort ? styles.shortVideo : ""}`}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    className={styles.closeButton}
                                    onClick={() => setSelectedVideo(null)}
                                >
                                    ✕
                                </button>
                                <div className={`${styles.videoWrapper} ${selectedVideo.isShort ? styles.shortWrapper : ""}`}>
                                    <iframe
                                        src={`${selectedVideo.url}?autoplay=1`}
                                        title="Video Review"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
