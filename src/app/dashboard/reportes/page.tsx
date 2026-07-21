import { createClient } from '@/utils/supabase/server'
import { Card } from '@/components/ui/Card'
import InstallmentList from '@/components/dashboard/InstallmentList'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ReportesPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const resolvedSearchParams = await searchParams;

  const now = new Date()
  
  // Generar lista de los últimos 12 meses
  const last12Months = []
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const value = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`
    const label = d.toLocaleString('es-ES', { month: 'long', year: 'numeric' })
    last12Months.push({ value, label })
  }

  // Por defecto, seleccionar el mes actual si no hay parámetro, o usar el parámetro
  const selectedMonthValue = resolvedSearchParams.month || last12Months[0].value
  
  // Calcular inicio y fin del mes seleccionado
  const [yearStr, monthStr] = selectedMonthValue.split('-')
  const y = parseInt(yearStr, 10)
  const m = parseInt(monthStr, 10) // 1-12
  
  const currentMonthStart = `${y}-${m.toString().padStart(2, '0')}-01`
  const nextMonthYear = m === 12 ? y + 1 : y
  const nextMonth = m === 12 ? 1 : m + 1
  const nextMonthStart = `${nextMonthYear}-${nextMonth.toString().padStart(2, '0')}-01`

  // Obtener cuotas del mes seleccionado
  const { data: installments } = await supabase
    .from('expense_installments')
    .select('*, expenses!inner(id, name, user_id, total_amount, start_date, end_date)')
    .eq('expenses.user_id', user.id)
    .gte('due_date', currentMonthStart)
    .lt('due_date', nextMonthStart)
    .order('due_date', { ascending: true })
    .order('id', { ascending: true })

  const userInstallments = installments || []

  // Calcular totales
  const totalAmount = userInstallments.reduce((acc, curr) => acc + Number(curr.amount), 0)
  const totalPaid = userInstallments.filter(i => i.is_paid).reduce((acc, curr) => acc + Number(curr.amount), 0)

  // Nombre del mes seleccionado para mostrar en el título
  const selectedMonthObj = last12Months.find(m => m.value === selectedMonthValue)
  const selectedMonthName = selectedMonthObj ? selectedMonthObj.label : selectedMonthValue

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, textTransform: 'capitalize', margin: 0 }}>
          Reporte de Gastos
        </h2>

        {/* Month Selector Component (Server Side rendered with Links) */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', width: '100%' }}>
           {last12Months.map((m) => {
             const isSelected = m.value === selectedMonthValue
             return (
               <Link
                 key={m.value}
                 href={`/dashboard/reportes?month=${m.value}`}
                 style={{
                   padding: '0.5rem 1rem',
                   borderRadius: 'var(--radius-full)',
                   background: isSelected ? 'var(--primary)' : 'var(--surface)',
                   color: isSelected ? '#fff' : 'var(--foreground)',
                   border: `1px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}`,
                   textDecoration: 'none',
                   fontSize: '0.85rem',
                   fontWeight: isSelected ? 600 : 400,
                   whiteSpace: 'nowrap',
                   textTransform: 'capitalize'
                 }}
               >
                 {m.label}
               </Link>
             )
           })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <Card glass style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
           <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Proyectado</span>
           <strong style={{ fontSize: '1.5rem' }}>S/ {totalAmount.toFixed(2)}</strong>
        </Card>
        <Card glass style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
           <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Pagado</span>
           <strong style={{ fontSize: '1.5rem', color: 'var(--success)' }}>S/ {totalPaid.toFixed(2)}</strong>
        </Card>
      </div>
      
      <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 600 }}>
        Detalle de {selectedMonthName}
      </h3>
      
      <Card>
        <InstallmentList items={userInstallments} readOnly={true} />
      </Card>
    </div>
  )
}
