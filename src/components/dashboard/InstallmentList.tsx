'use client'

import { Checkbox } from '@/components/ui/Checkbox'
import { toggleInstallment } from '@/app/dashboard/actions'
import { useTransition, useState } from 'react'
import { Eye, CreditCard, Calendar as CalendarIcon, Banknote } from 'lucide-react'
import { ExpenseModal } from './ExpenseModal'

interface Installment {
  id: string
  amount: number
  due_date: string
  is_paid: boolean
  expense_id: string
  expenses: { 
    name: string
    total_amount: number
    start_date: string
    end_date: string
  } | null
}

export default function InstallmentList({ items, readOnly = false }: { items: Installment[], readOnly?: boolean }) {
  const [isPending, startTransition] = useTransition()
  const [selectedExpenseId, setSelectedExpenseId] = useState<string | null>(null)

  if (items.length === 0) {
    return <p style={{ color: 'var(--text-muted)' }}>No tienes gastos registrados para este mes.</p>
  }

  return (
    <>
      {isPending && !readOnly && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'rgba(0,0,0,0.4)', zIndex: 9999, 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(3px)'
        }}>
          <div style={{ 
            width: '40px', height: '40px', 
            border: '4px solid rgba(255,255,255,0.3)', 
            borderTopColor: '#fff', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite' 
          }} />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {items.map((item) => (
            <div key={item.id} style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--background)', transition: 'all 0.2s', opacity: readOnly && item.is_paid ? 0.7 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                  <Checkbox 
                    label={
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                        <span style={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--foreground)' }}>
                          <CreditCard size={15} color="var(--primary)" />
                          {item.expenses?.name || 'Gasto'}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Banknote size={14} /> S/ {Number(item.amount).toFixed(2)}
                        </span>
                      </div>
                    }
                    checked={item.is_paid}
                    disabled={readOnly || isPending}
                    onChange={() => {
                      if (readOnly) return;
                      startTransition(() => {
                        toggleInstallment(item.id, item.is_paid)
                      })
                    }}
                  />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <button 
                    onClick={() => setSelectedExpenseId(item.expense_id)}
                    style={{ 
                      background: 'var(--surface)', 
                      border: '1px solid var(--border)', 
                      borderRadius: 'var(--radius-sm)', 
                      padding: '0.4rem 0.6rem', 
                      color: 'var(--text-muted)', 
                      display: 'flex', 
                      alignItems: 'center',
                      gap: '0.3rem', 
                      transition: 'all 0.2s', 
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}
                    title="Ver detalle"
                  >
                    <Eye size={14} /> DETALLE
                  </button>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <CalendarIcon size={12} />
                    {new Date(item.due_date + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
        ))}
      </div>
      
      {selectedExpenseId && (
        <ExpenseModal 
          expenseId={selectedExpenseId} 
          onClose={() => setSelectedExpenseId(null)} 
        />
      )}
    </>
  )
}
