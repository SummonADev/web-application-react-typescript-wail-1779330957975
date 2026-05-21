import { clsx } from 'clsx';
import styles from './Card.module.css';
import type { CSSProperties } from 'react';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
};

export default function Card({ children, className, elevated = false, onClick, style }: CardProps) {
  return (
    <div
      className={clsx(styles.card, elevated && styles.elevated, onClick && styles.clickable, className)}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}
