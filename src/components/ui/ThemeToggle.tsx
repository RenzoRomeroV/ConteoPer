"use client"

import * as React from "react"
import { Moon, Sun, Laptop } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  if (!mounted) return <div style={{ width: 36, height: 36 }} />

  return (
    <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', padding: '0.25rem' }}>
      <button
        onClick={() => setTheme('light')}
        style={{ padding: '0.5rem', borderRadius: '50%', background: theme === 'light' ? 'var(--primary)' : 'transparent', color: theme === 'light' ? 'white' : 'var(--text-muted)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
        title="Modo Claro"
      >
        <Sun size={16} />
      </button>
      <button
        onClick={() => setTheme('system')}
        style={{ padding: '0.5rem', borderRadius: '50%', background: theme === 'system' ? 'var(--primary)' : 'transparent', color: theme === 'system' ? 'white' : 'var(--text-muted)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
        title="Sistema"
      >
        <Laptop size={16} />
      </button>
      <button
        onClick={() => setTheme('dark')}
        style={{ padding: '0.5rem', borderRadius: '50%', background: theme === 'dark' ? 'var(--primary)' : 'transparent', color: theme === 'dark' ? 'white' : 'var(--text-muted)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
        title="Modo Oscuro"
      >
        <Moon size={16} />
      </button>
    </div>
  )
}
