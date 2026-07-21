'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addExpense(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('No autorizado')

  const name = formData.get('name') as string
  const monthlyAmount = parseFloat(formData.get('amount') as string)
  const startDate = formData.get('start_date') as string
  const endDate = formData.get('end_date') as string

  // Calculate total months (inclusive)
  const start = new Date(startDate)
  const end = new Date(endDate)
  let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1
  
  if (months <= 0) months = 1
  
  const totalAmount = monthlyAmount * months

  // Insert expense
  const { data: expense, error: expenseError } = await supabase
    .from('expenses')
    .insert({
      user_id: user.id,
      name,
      total_amount: totalAmount,
      start_date: startDate,
      end_date: endDate
    })
    .select()
    .single()

  if (expenseError) throw new Error(expenseError.message)

  const installments = []
  for (let i = 0; i < months; i++) {
    const dueDate = new Date(start.getFullYear(), start.getMonth() + i, start.getDate())
    installments.push({
      expense_id: expense.id,
      amount: monthlyAmount,
      due_date: dueDate.toISOString().split('T')[0],
      is_paid: false
    })
  }

  const { error: instError } = await supabase.from('expense_installments').insert(installments)
  if (instError) throw new Error(instError.message)

  revalidatePath('/dashboard')
  return { success: true }
}

export async function toggleInstallment(id: string, currentStatus: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('expense_installments')
    .update({ is_paid: !currentStatus })
    .eq('id', id)

  if (error) throw new Error(error.message)
  revalidatePath('/dashboard')
}

export async function updateIncome(amount: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('No autorizado')

  // Buscar ingreso actual
  const { data: incomes } = await supabase
    .from('incomes')
    .select('id')
    .eq('user_id', user.id)
    .order('month', { ascending: false })
    .limit(1)

  if (incomes && incomes.length > 0) {
    // Actualizar
    await supabase.from('incomes').update({ amount }).eq('id', incomes[0].id)
  } else {
    // Insertar nuevo
    const today = new Date().toISOString().split('T')[0]
    await supabase.from('incomes').insert({ user_id: user.id, amount, month: today })
  }
  
  revalidatePath('/dashboard')
}

export async function getExpenseStats(expenseId: string) {
  const supabase = await createClient()
  
  const { data: expense, error: expError } = await supabase
    .from('expenses')
    .select('*')
    .eq('id', expenseId)
    .single()
    
  if (expError) throw new Error(expError.message)
  
  const { data: installments, error: instError } = await supabase
    .from('expense_installments')
    .select('*')
    .eq('expense_id', expenseId)
    .order('due_date', { ascending: true })
    
  if (instError) throw new Error(instError.message)
  
  const totalInstallments = installments.length
  const paidInstallments = installments.filter(i => i.is_paid).length
  const totalPaid = installments.filter(i => i.is_paid).reduce((acc, curr) => acc + Number(curr.amount), 0)
  
  const start = new Date(expense.start_date)
  const end = new Date(expense.end_date)
  const today = new Date()
  
  const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)))
  const daysPassed = Math.max(0, Math.ceil((today.getTime() - start.getTime()) / (1000 * 3600 * 24)))
  
  return {
    expense,
    totalInstallments,
    paidInstallments,
    totalPaid,
    totalDays,
    daysPassed
  }
}

export async function deleteExpense(expenseId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('No autorizado')

  // Borrar cuotas primero por si la base de datos no tiene cascade delete (aunque lo ideal es que sí)
  await supabase.from('expense_installments').delete().eq('expense_id', expenseId)
  
  // Luego borrar el gasto
  const { error } = await supabase.from('expenses').delete().eq('id', expenseId).eq('user_id', user.id)
  
  if (error) throw new Error(error.message)
  
  revalidatePath('/dashboard')
}
