'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import styles from './Hero.module.css';

export const Hero = () => {
    return (
        <section className={styles.section}>
            <div className={styles.blob1} />
            <div className={styles.blob2} />

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className={styles.greeting}>Hello, I&apos;m</h2>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                    className={styles.name}
                >
                    <span className="gradient-text">
                        {portfolioData.personalInfo.name}
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <p className={styles.role}>
                        {portfolioData.personalInfo.role}
                    </p>
                    <p className={styles.tagline}>
                        {portfolioData.personalInfo.tagline}
                    </p>

                    <div className={styles.ctaGroup}>
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className={styles.scrollIndicator}
            >
                <span>Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ArrowDown size={20} />
                </motion.div>
            </motion.div>
        </section>
    );
};
