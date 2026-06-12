import type { InvoiceStatus } from '@/types'
import { invoiceStatusLabel } from '@/utils/invoice'
import { cn } from '@/utils/cn'

const statusStyles: Record<InvoiceStatus, string> = {
  COMPLETED: 'bg-emerald-50 text-emerald-700',
  DRAFT: 'bg-amber-50 text-amber-700',
  CANCELLED: 'bg-red-50 text-red-700',
}

interface InvoiceStatusBadgeProps {
  status: InvoiceStatus
  className?: string
}

export function InvoiceStatusBadge({ status, className }: InvoiceStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
        statusStyles[status],
        className,
      )}
    >
      {invoiceStatusLabel(status)}
    </span>
  )
}
