'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Zap } from 'lucide-react';
import styles from './ProjectCard.module.css';

interface ProjectProps {
    title: string;
    description: string;
    tech: string[];
    metrics: string[];
    period: string;
}

export const ProjectCard = ({ project, index }: { project: ProjectProps, index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={styles.cardWrapper}
        >
            <div className={styles.gradientBorder} />

            <div className={styles.cardContent}>
                <div className={styles.header}>
                    <h3 className={styles.title}>
                        {project.title}
                    </h3>
                    <div className={styles.links}>
                        <span className={styles.iconBtn}>
                            <Github size={18} />
                        </span>
                        <span className={styles.iconBtn}>
                            <ExternalLink size={18} />
                        </span>
                    </div>
                </div>

                {project.metrics.length > 0 && (
                    <div className={styles.metrics}>
                        {project.metrics.map((metric, i) => (
                            <div key={i} className={styles.metricBadge}>
                                <Zap size={14} />
                                <span>{metric}</span>
                            </div>
                        ))}
                    </div>
                )}

                <p className={styles.description}>
                    {project.description}
                </p>

                <div className={styles.techStack}>
                    {project.tech.map((t) => (
                        <span key={t} className={styles.techBadge}>
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};
