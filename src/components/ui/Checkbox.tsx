import React, { useId } from 'react';
import styles from './Checkbox.module.css';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  subLabel?: React.ReactNode;
}

export const Checkbox = ({ label, subLabel, className, ...props }: CheckboxProps) => {
  const id = useId();

  return (
    <label htmlFor={id} className={`${styles.checkboxWrapper} ${className || ''}`}>
      <input
        id={id}
        type="checkbox"
        className={styles.checkboxInput}
        {...props}
      />
      <div className={styles.customCheckbox}>
        <svg viewBox="0 0 24 24" className={styles.checkmark}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      {(label || subLabel) && (
        <div className={styles.labelContainer}>
          {label && <span className={styles.label}>{label}</span>}
          {subLabel && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '6px' }}>{subLabel}</span>}
        </div>
      )}
    </label>
  );
};
