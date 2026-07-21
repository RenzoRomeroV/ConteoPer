'use client'

import { useState, useEffect, useTransition } from 'react'
import { getExpenseStats, deleteExpense } from '@/app/dashboard/actions'
import { X, CalendarDays, CheckCircle2, TrendingUp, Clock, Trash2, Receipt } from 'lucide-react'

import { createPortal } from 'react-dom'

export function ExpenseModal({ expenseId, onClose }: { expenseId: string, onClose: () => void }) {
  const [stats, setStats] = useState<any>(null)
  const [isPending, startTransition] = useTransition()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
    getExpenseStats(expenseId).then(setStats)
  }, [expenseId])
  
  if (!mounted) return null
  
  return createPortal(
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      background: 'rgba(0,0,0,0.65)', 
      backdropFilter: 'blur(10px)', 
      WebkitBackdropFilter: 'blur(10px)', 
      display: 'flex', alignItems: 'center', justifyContent: 'center', 
      zIndex: 99999, padding: '1rem' 
    }}>
       <div style={{ 
         background: 'var(--surface)', 
         borderRadius: 'var(--radius-lg)', 
         width: '100%', 
         maxWidth: '420px', 
         padding: '1.75rem', 
         position: 'relative', 
         boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', 
         border: '1px solid var(--border)',
         margin: 'auto',
         maxHeight: '90vh',
         overflowY: 'auto'
       }}>
          <button 
            onClick={onClose} 
            style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'var(--background)', borderRadius: '50%', padding: '0.4rem', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
          
          {!stats ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', gap: '1rem' }}>
              <div style={{ width: '30px', height: '30px', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
              <p style={{ color: 'var(--text-muted)' }}>Cargando detalles...</p>
            </div>
          ) : (
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: 'var(--radius-md)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Receipt size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.1rem', textTransform: 'uppercase' }}>{stats.expense.name}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <CalendarDays size={12} /> {stats.expense.start_date} al {stats.expense.end_date}
                    </p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   
                   {/* Tarjeta de Montos */}
                   <div style={{ background: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><TrendingUp size={14}/> Total a pagar</span>
                        <strong style={{ fontSize: '1.1rem' }}>S/ {stats.expense.total_amount}</strong>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={14} color="var(--success)"/> Ya pagado</span>
                        <strong style={{ fontSize: '1.1rem', color: 'var(--success)' }}>S/ {stats.totalPaid.toFixed(2)}</strong>
                      </div>
                   </div>
                   
                   {/* Tarjeta de Cuotas */}
                   <div style={{ background: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CalendarDays size={14}/> Meses totales</span>
                        <strong style={{ fontSize: '1.1rem' }}>{stats.totalInstallments} meses</strong>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><CheckCircle2 size={14} color="var(--success)"/> Pagados</span>
                        <strong style={{ fontSize: '1.1rem', color: 'var(--success)' }}>{stats.paidInstallments} meses</strong>
                      </div>
                   </div>

                   {/* Tarjeta de Días */}
                   <div style={{ background: 'var(--background)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Clock size={14}/> Días totales</span>
                        <strong style={{ fontSize: '1.1rem' }}>{stats.totalDays} días</strong>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Transcurridos</span>
                        <strong style={{ fontSize: '1.1rem' }}>{stats.daysPassed} días</strong>
                      </div>
                   </div>

                   <button 
                     disabled={isPending}
                     onClick={() => {
                       if (confirm('¿Estás seguro de eliminar este gasto por completo?')) {
                         startTransition(async () => {
                           await deleteExpense(expenseId)
                           onClose()
                         })
                       }
                     }}
                     style={{
                       marginTop: '0.5rem',
                       display: 'flex',
                       alignItems: 'center',
                       justifyContent: 'center',
                       gap: '0.5rem',
                       padding: '0.75rem',
                       background: 'rgba(239, 68, 68, 0.1)',
                       color: '#ef4444',
                       border: '1px solid rgba(239, 68, 68, 0.2)',
                       borderRadius: 'var(--radius-md)',
                       cursor: isPending ? 'not-allowed' : 'pointer',
                       fontWeight: 500,
                       transition: 'all 0.2s',
                       opacity: isPending ? 0.7 : 1
                     }}
                   >
                     <Trash2 size={16} />
                     {isPending ? 'Eliminando...' : 'Eliminar Gasto'}
                   </button>
                </div>
             </div>
          )}
       </div>
    </div>,
    document.body
  )
}
