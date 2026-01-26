'use client';

import { portfolioData } from '@/data/portfolio';
import styles from './Skills.module.css';

export const Skills = () => {
    return (
        <section id="skills" className={styles.section}>
            <div className="container">
                <h2 className={styles.title}>
                    <span className="gradient-text">Technical Arsenal</span>
                </h2>

                <div className={styles.grid}>
                    {Object.entries(portfolioData.skills).map(([category, items]) => (
                        <div key={category} className={styles.card}>
                            <h3 className={styles.categoryTitle}>
                                {category.replace(/([A-Z])/g, ' $1').trim()}
                            </h3>
                            <div className={styles.skillList}>
                                {items.map((skill) => (
                                    <span key={skill} className={styles.badge}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
