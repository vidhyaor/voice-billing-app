export type CustomerSortField = 'name' | 'outstandingBalance' | 'createdAt'

export interface Customer {
  id: string
  name: string
  phone: string
  address: string | null
  outstandingBalance: string
  createdAt: string
  updatedAt: string
}

export interface CreateCustomerInput {
  name: string
  phone: string
  address?: string | null
}

export interface CustomerListParams {
  page?: number
  limit?: number
  name?: string
  phone?: string
  hasOutstanding?: 'true' | 'false'
  sortBy?: CustomerSortField
  sortOrder?: 'asc' | 'desc'
}

export interface CreditSale {
  id: string
  invoiceNumber: string
  total: string
  status: string
  paymentType: string
  createdAt: string
}

export interface PaymentHistoryItem {
  id: string
  amount: string
  paymentDate: string
  notes: string | null
}

export interface CustomerLedgerSummary {
  totalCreditSales: string
  totalPaymentsCollected: string
  outstandingBalance: string
  creditInvoiceCount: number
  paymentCount: number
}

export interface CustomerLedger extends Customer {
  summary: CustomerLedgerSummary
  creditSales: CreditSale[]
  paymentHistory: PaymentHistoryItem[]
}
