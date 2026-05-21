import { clsx } from 'clsx';
import styles from './Card.module.css';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  onClick?: () => void;
};

export default function Card({ children, className, elevated = false, onClick }: CardProps) {
  return (
    <div
      className={clsx(styles.card, elevated && styles.elevated, onClick && styles.clickable, className)}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
