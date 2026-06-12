export type PaymentType = 'CASH' | 'CARD' | 'UPI' | 'CREDIT'

export type InvoiceStatus = 'DRAFT' | 'COMPLETED' | 'CANCELLED'

export interface InvoiceCustomer {
  id: string
  name: string
  phone: string
}

export interface InvoiceListItem {
  id: string
  invoiceNumber: string
  customerId: string
  customer: InvoiceCustomer
  subtotal: string
  discount: string
  tax: string
  total: string
  paymentType: PaymentType
  status: InvoiceStatus
  itemCount: number
  createdAt: string
}

export interface InvoiceItemInput {
  productId: string
  quantity: number
  unitPrice?: number
}

export interface CreateInvoiceInput {
  invoiceNumber?: string
  customerId: string
  discount?: number
  tax?: number
  paymentType: PaymentType
  items: InvoiceItemInput[]
}

export interface InvoiceProduct {
  id: string
  name: string
  productCode: string
  unit: string
}

export interface InvoiceItem {
  id: string
  productId: string
  product: InvoiceProduct
  quantity: string
  unitPrice: string
  amount: string
}

export interface Invoice extends InvoiceListItem {
  items: InvoiceItem[]
}

export type InvoiceSortField = 'createdAt' | 'total' | 'invoiceNumber'

export interface InvoiceListParams {
  page?: number
  limit?: number
  customerId?: string
  invoiceNumber?: string
  paymentType?: PaymentType
  status?: InvoiceStatus
  startDate?: string
  endDate?: string
  sortBy?: InvoiceSortField
  sortOrder?: 'asc' | 'desc'
}
