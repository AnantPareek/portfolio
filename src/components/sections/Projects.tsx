'use client';

import { portfolioData } from '@/data/portfolio';
import { ProjectCard } from '@/components/ui/ProjectCard';
import styles from './Projects.module.css';

export const Projects = () => {
    return (
        <section id="projects" className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        <span className="gradient-text">Engineered Solutions</span>
                    </h2>
                    <p className={styles.subtitle}>
                        A selection of projects where technical complexity meets user experience.
                    </p>
                </div>

                <div className={styles.grid}>
                    {portfolioData.projects.map((project, idx) => (
                        <ProjectCard key={project.title} project={project} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
};
