import type { InvoiceListItem } from './invoice'
import type { Payment } from './payment'

export type {
  OutstandingBalanceCustomer,
  OutstandingBalancesReport,
  SalesByPaymentType,
  SalesReport,
  SalesSummary,
} from './report'

export interface DashboardData {
  todaySales: string
  todayInvoiceCount: number
  outstandingBalance: string
  totalCustomers: number
  totalProducts: number
  recentInvoices: InvoiceListItem[]
  recentPayments: Payment[]
}
