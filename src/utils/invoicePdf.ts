import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Invoice } from '@/types'
import { formatCurrency } from '@/utils/billing'
import { formatDateTime } from '@/utils/date'
import { parseMoney, paymentTypeLabel } from '@/utils/invoice'

export function downloadInvoicePdf(invoice: Invoice): void {
  const doc = new jsPDF()
  const margin = 14

  doc.setFontSize(18)
  doc.text('Voice Billing UI', margin, 20)

  doc.setFontSize(11)
  doc.setTextColor(80)
  doc.text(`Invoice: ${invoice.invoiceNumber}`, margin, 30)
  doc.text(`Date: ${formatDateTime(invoice.createdAt)}`, margin, 36)
  doc.text(
    `Customer: ${invoice.customer.name} (${invoice.customer.phone})`,
    margin,
    42,
  )
  doc.text(`Payment: ${paymentTypeLabel(invoice.paymentType)}`, margin, 48)
  doc.text(`Status: ${invoice.status}`, margin, 54)

  autoTable(doc, {
    startY: 62,
    head: [['Product', 'Code', 'Qty', 'Unit Price', 'Amount']],
    body: invoice.items.map((item) => [
      item.product.name,
      item.product.productCode,
      item.quantity,
      formatCurrency(parseMoney(item.unitPrice)),
      formatCurrency(parseMoney(item.amount)),
    ]),
    styles: { fontSize: 9 },
    headStyles: { fillColor: [79, 70, 229] },
  })

  const finalY = (doc as jsPDF & { lastAutoTable: { finalY: number } })
    .lastAutoTable.finalY
  let y = finalY + 10

  doc.setTextColor(0)
  doc.setFontSize(10)

  const summaryRows = [
    ['Subtotal', formatCurrency(parseMoney(invoice.subtotal))],
    ['Discount', `-${formatCurrency(parseMoney(invoice.discount))}`],
    ['Tax', formatCurrency(parseMoney(invoice.tax))],
    ['Total', formatCurrency(parseMoney(invoice.total))],
  ]

  for (const [label, value] of summaryRows) {
    doc.text(label, margin + 120, y)
    doc.text(value, margin + 170, y, { align: 'right' })
    y += 7
  }

  doc.save(`${invoice.invoiceNumber}.pdf`)
}
