import { login, signup } from './actions'
import { Card } from '@/components/ui/Card'
import { Mail, Lock, LogIn } from 'lucide-react'

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const error = resolvedSearchParams?.error;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '1rem', background: 'var(--background)' }}>
      <Card glass style={{ width: '100%', maxWidth: '400px', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <img 
            src="/Conteo.png" 
            alt="Conteo Logo" 
            style={{ 
              width: '80px', 
              height: '80px', 
              objectFit: 'contain', 
              margin: '0 auto 1rem', 
              display: 'block' 
            }} 
          />
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }}>Mi Conteo</h1>
          <p style={{ color: 'var(--text-muted)' }}>Ingresa para gestionar tus gastos</p>
        </div>

        {error === 'Invalid_Credentials' && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', fontSize: '0.9rem', fontWeight: 500, border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            El correo o la contraseña son incorrectos.
          </div>
        )}
        
        <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Email</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                <Mail size={18} />
              </div>
              <input 
                id="email" 
                name="email" 
                type="email" 
                required 
                style={{ width: '100%', padding: '0.85rem 0.85rem 0.85rem 2.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="password" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Contraseña</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                <Lock size={18} />
              </div>
              <input 
                id="password" 
                name="password" 
                type="password" 
                required 
                style={{ width: '100%', padding: '0.85rem 0.85rem 0.85rem 2.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
              />
            </div>
          </div>
          
          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button 
              type="submit"
              style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-full)', fontWeight: 'bold', border: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
            >
              <LogIn size={18} />
              Entrar
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}
