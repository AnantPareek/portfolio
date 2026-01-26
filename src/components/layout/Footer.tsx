import styles from './Footer.module.css';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>© {new Date().getFullYear()} Anant Pareek. Built with Next.js & Framer Motion.</p>
        </footer>
    );
};
