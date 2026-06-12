import type { InvoiceStatus, PaymentType } from '@/types'
import { parseProductPrice } from '@/utils/billing'

export function parseMoney(value: string | number): number {
  return parseProductPrice(value)
}

export function toStartOfDayISO(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`)
  return date.toISOString()
}

export function toEndOfDayISO(dateStr: string): string {
  const date = new Date(`${dateStr}T23:59:59.999`)
  return date.toISOString()
}

export function paymentTypeLabel(type: PaymentType): string {
  const labels: Record<PaymentType, string> = {
    CASH: 'Cash',
    CARD: 'Card',
    UPI: 'UPI',
    CREDIT: 'Credit',
  }
  return labels[type]
}

export function invoiceStatusLabel(status: InvoiceStatus): string {
  const labels: Record<InvoiceStatus, string> = {
    DRAFT: 'Draft',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
  }
  return labels[status]
}
