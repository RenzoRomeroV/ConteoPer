'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { Menu, X, LayoutDashboard, BarChart3, LogOut } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { logout } from '@/app/login/actions'

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const pathname = usePathname()

  const toggleMenu = () => setIsOpen(!isOpen)

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { href: '/dashboard/reportes', label: 'Reportes', icon: <BarChart3 size={18} /> },
  ]

  const handleLogout = () => {
    startTransition(() => {
      logout()
    })
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={toggleMenu}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '0.5rem',
          color: 'var(--foreground)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
        }}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <>
          <div 
            onClick={() => setIsOpen(false)}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 40 }}
          />
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 0.5rem)',
            right: 0,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
            padding: '0.5rem',
            width: '200px',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem'
          }}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  textDecoration: 'none',
                  color: pathname === link.href ? 'var(--primary)' : 'var(--foreground)',
                  background: pathname === link.href ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  fontWeight: pathname === link.href ? 600 : 400,
                  transition: 'background 0.2s'
                }}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            
            <button
              onClick={handleLogout}
              disabled={isPending}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: 'transparent',
                color: 'var(--destructive, #ef4444)',
                fontWeight: 500,
                cursor: isPending ? 'not-allowed' : 'pointer',
                textAlign: 'left',
                width: '100%',
                opacity: isPending ? 0.7 : 1
              }}
            >
              <LogOut size={18} />
              {isPending ? 'Saliendo...' : 'Cerrar sesión'}
            </button>

            <div style={{ borderTop: '1px solid var(--border)', marginTop: '0.25rem', paddingTop: '0.5rem', display: 'flex', justifyContent: 'center' }}>
              <ThemeToggle />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
