import { TopNavigation } from '@/components/dashboard/TopNavigation';
import { MobileMenu } from '@/components/dashboard/MobileMenu';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1rem' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Mi Conteo</h1>
          <MobileMenu />
        </div>
        <TopNavigation />
      </header>
      {children}
    </div>
  )
}
