import styles from './ProgressBar.module.css';

type ProgressBarProps = {
  value: number;
  max?: number;
  label?: string;
  color?: 'accent' | 'success' | 'primary';
};

export default function ProgressBar({ value, max = 100, label, color = 'accent' }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.track}>
        <div
          className={`${styles.fill} ${styles[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={styles.value}>{pct}%</span>
    </div>
  );
}
