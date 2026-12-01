import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  value: number;
  label: string;
  className?: string;
}

function ProgressBar({ value, label, className = '' }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={`${styles.track} ${className}`}
      role='progressbar'
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
    >
      <div className={styles.fill} style={{ width: `${safeValue}%` }} />
    </div>
  );
}

export default ProgressBar;
