import { createClient } from '@/utils/supabase/server'
import { SummaryWidget } from '@/components/dashboard/SummaryWidget'
import { Card } from '@/components/ui/Card'
import InstallmentList from '@/components/dashboard/InstallmentList'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Fechas del mes actual local
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1 // 1-12
  
  const currentMonthStart = `${year}-${month.toString().padStart(2, '0')}-01`
  const nextMonthYear = month === 12 ? year + 1 : year
  const nextMonth = month === 12 ? 1 : month + 1
  const nextMonthStart = `${nextMonthYear}-${nextMonth.toString().padStart(2, '0')}-01`

  // Obtener sueldo neto del mes
  const { data: incomes } = await supabase
    .from('incomes')
    .select('amount')
    .eq('user_id', user.id)
    .order('month', { ascending: false })
    .limit(1)
    
  const netSalary = incomes && incomes.length > 0 ? Number(incomes[0].amount) : 0

  // Obtener cuotas SOLO DEL MES ACTUAL
  const { data: installments } = await supabase
    .from('expense_installments')
    .select('*, expenses!inner(id, name, user_id, total_amount, start_date, end_date)')
    .eq('expenses.user_id', user.id)
    .gte('due_date', currentMonthStart)
    .lt('due_date', nextMonthStart)
    .order('due_date', { ascending: true })
    .order('id', { ascending: true })

  const userInstallments = installments || []

  // El Saldo Disponible se calcula solo basado en los gastos de este mes
  const totalPaid = userInstallments
    .filter((i) => i.is_paid)
    .reduce((acc, curr) => acc + Number(curr.amount), 0)

  // Mes en texto para el título
  const mesNombre = now.toLocaleString('es-ES', { month: 'long' })
  
  const isAllPaid = userInstallments.length > 0 && userInstallments.every(i => i.is_paid);

  return (
    <div>
      <SummaryWidget netSalary={netSalary} totalPaid={totalPaid} />
      
      {isAllPaid && (
        <div style={{
          background: 'rgba(34, 197, 94, 0.15)',
          border: '1px solid rgba(34, 197, 94, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: 'var(--success)'
        }}>
          <div style={{ background: 'var(--success)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', margin: 0 }}>¡Estás al día en tus pagos!</h3>
            <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.9 }}>Felicidades, has completado todas tus cuotas de este mes.</p>
          </div>
        </div>
      )}
      
      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 600, textTransform: 'capitalize' }}>
        Gastos de {mesNombre}
      </h2>
      
      <Card>
        <InstallmentList items={userInstallments} />
      </Card>
    </div>
  )
}
