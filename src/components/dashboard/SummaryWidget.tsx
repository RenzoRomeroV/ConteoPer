'use client'

import React, { useState, useTransition } from 'react';
import styles from './SummaryWidget.module.css';
import { updateIncome } from '@/app/dashboard/actions';

interface SummaryProps {
  netSalary: number;
  totalPaid: number;
}

export const SummaryWidget = ({ netSalary, totalPaid }: SummaryProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newSalary, setNewSalary] = useState(netSalary);
  const [isPending, startTransition] = useTransition();

  const remaining = netSalary - totalPaid;

  const handleSave = () => {
    startTransition(() => {
      updateIncome(newSalary).then(() => {
        setIsEditing(false);
      });
    });
  };

  return (
    <div className={styles.widget}>
      <span className={styles.label}>Saldo Disponible</span>
      <span className={styles.amount}>S/ {remaining.toFixed(2)}</span>
      
      <div className={styles.details}>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Sueldo Neto</span>
          {isEditing ? (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input 
                type="number" 
                value={newSalary} 
                onChange={(e) => setNewSalary(Number(e.target.value))}
                style={{ width: '90px', padding: '0.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.1)', color: 'white', outline: 'none' }}
                disabled={isPending}
              />
              <button 
                onClick={handleSave} 
                disabled={isPending}
                style={{ padding: '0.25rem 0.5rem', background: 'white', color: 'var(--primary)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontWeight: 'bold' }}
              >
                {isPending ? '...' : 'Guardar'}
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className={styles.detailAmount}>S/ {netSalary.toFixed(2)}</span>
              <button 
                onClick={() => setIsEditing(true)}
                style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', borderRadius: '4px', padding: '2px 6px', fontSize: '0.75rem', cursor: 'pointer' }}
                title="Editar sueldo"
              >
                Editar
              </button>
            </div>
          )}
        </div>
        <div className={styles.detailItem} style={{ alignItems: 'flex-end' }}>
          <span className={styles.detailLabel}>Gastos Pagados</span>
          <span className={styles.detailAmount}>S/ {totalPaid.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};
