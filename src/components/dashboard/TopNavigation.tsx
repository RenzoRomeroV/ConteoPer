'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ArrowLeft } from 'lucide-react';

export function TopNavigation() {
  const pathname = usePathname();
  const isNuevoGasto = pathname === '/dashboard/nuevo';
  const isReportes = pathname.startsWith('/dashboard/reportes');

  if (isReportes) return null;

  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {isNuevoGasto ? (
          <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 500, textDecoration: 'none' }}>
            <ArrowLeft size={16} /> Volver
          </Link>
        ) : (
          <>
            <Link href="/dashboard" style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 500 }}>Resumen</Link>
            <Link href="/dashboard/nuevo" style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.95rem' }}>+ Nuevo Gasto</Link>
          </>
        )}
      </div>
    </div>
  );
}
