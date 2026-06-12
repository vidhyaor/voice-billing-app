import type { BillItem, BillTotals } from '@/types'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
})

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount)
}

export function calculateItemAmount(price: number, quantity: number): number {
  return Number((price * quantity).toFixed(2))
}

export function calculateBillTotals(
  items: BillItem[],
  discount: number,
  taxRate: number,
): BillTotals {
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.amount, 0).toFixed(2),
  )
  const safeDiscount = Math.min(Math.max(discount, 0), subtotal)
  const taxableAmount = subtotal - safeDiscount
  const tax = Number(((taxableAmount * taxRate) / 100).toFixed(2))
  const total = Number((taxableAmount + tax).toFixed(2))

  return {
    subtotal,
    discount: safeDiscount,
    tax,
    total,
  }
}

export function parseProductPrice(price: string | number): number {
  return Number.parseFloat(String(price))
}
