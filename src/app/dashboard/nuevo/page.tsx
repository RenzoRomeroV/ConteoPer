'use client'

import { Card } from '@/components/ui/Card';
import { addExpense } from '../actions';
import { Calendar, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';

export default function NuevoGastoPage() {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      await addExpense(formData);
      setShowModal(true);
    } catch (e) {
      console.error(e);
      alert('Error al registrar el gasto');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600 }}>Registrar Nuevo Gasto</h2>
      
      <Card glass>
        <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="name" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Nombre del Gasto (ej. Computadora)</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              required 
              style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label htmlFor="amount" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Monto de cuota por mes (S/)</label>
              <input 
                id="amount" 
                name="amount" 
                type="number" 
                step="0.01"
                required 
                style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: '1 1 200px' }}>
              <label htmlFor="start_date" style={{ fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} /> Fecha Inicio
              </label>
              <input 
                id="start_date" 
                name="start_date" 
                type="date" 
                required 
                style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: '1 1 200px' }}>
              <label htmlFor="end_date" style={{ fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} /> Fecha Fin
              </label>
              <input 
                id="end_date" 
                name="end_date" 
                type="date" 
                required 
                style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            style={{ 
              marginTop: '1rem', padding: '0.85rem', background: 'var(--primary)', color: 'white', 
              borderRadius: 'var(--radius-full)', fontWeight: 'bold', border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1
            }}
          >
            {isSubmitting ? 'Guardando...' : 'Guardar y Generar Cuotas'}
          </button>
        </form>
      </Card>

      {showModal && typeof document !== 'undefined' && createPortal(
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
            maxWidth: '350px',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            border: '1px solid var(--border)'
          }}>
            <CheckCircle size={48} color="var(--success)" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, textAlign: 'center' }}>¡Gasto registrado con éxito!</h3>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
              Se han generado las cuotas correctamente.
            </p>
            <button
              onClick={() => router.push('/dashboard')}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Aceptar
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
