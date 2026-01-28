'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import styles from './Navbar.module.css';

export const Navbar = () => {
    const navItems = [
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={styles.nav}
        >
            <div className={`glass-panel ${styles.navContainer}`}>
                <Link href="/" className={`${styles.logo} gradient-text`}>
                    {portfolioData.personalInfo.name}
                </Link>

                <div className={styles.links}>
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={styles.linkItem}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>

                <div className={styles.socials}>
                    <a
                        href={portfolioData.personalInfo.contact.github}
                        className={styles.socialIcon}
                        aria-label="GitHub Profile"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href={portfolioData.personalInfo.contact.linkedin}
                        className={styles.socialIcon}
                        aria-label="LinkedIn Profile"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href={`mailto:${portfolioData.personalInfo.contact.email}`}
                        className={styles.socialIcon}
                        aria-label="Send Email"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </motion.nav>
    );
};
