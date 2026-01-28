'use client';

import { portfolioData } from '@/data/portfolio';
import { Mail, Linkedin, Github } from 'lucide-react';
import styles from './Contact.module.css';

export const Contact = () => {
    const { contact } = portfolioData.personalInfo;

    return (
        <section id="contact" className={styles.section}>
            <div className={styles.content}>
                <h2 className={styles.title}>
                    Ready to <span className="gradient-text">Ship Quality?</span>
                </h2>
                <p className={styles.text}>
                    I&apos;m currently open to opportunities. If you&apos;re looking for a developer who ships fast and cares about the details, let&apos;s talk.
                </p>

                <div className={styles.actions}>
                    <a
                        href={`mailto:${contact.email}`}
                        className="btn btn-primary"
                    >
                        <Mail size={20} />
                        <span>Say Hello</span>
                    </a>

                    <div className={styles.socials}>
                        <a
                            href={contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialBtn}
                            aria-label="LinkedIn Profile"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href={contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialBtn}
                            aria-label="GitHub Profile"
                        >
                            <Github size={24} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
