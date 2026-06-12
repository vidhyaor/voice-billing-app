export interface ReportDateRangeParams {
  startDate?: string
  endDate?: string
}

export interface SalesSummary {
  invoiceCount: number
  subtotal: string
  discount: string
  tax: string
  total: string
}

export interface SalesByPaymentType {
  paymentType: string
  invoiceCount: number
  total: string
}

export interface SalesReportRecentInvoice {
  id: string
  invoiceNumber: string
  customerName: string
  total: string
  paymentType: string
  createdAt: string
}

export interface SalesReport {
  summary: SalesSummary
  byPaymentType: SalesByPaymentType[]
  recentInvoices: SalesReportRecentInvoice[]
}

export interface CustomerReportSummary {
  totalCustomers: number
  customersWithOutstanding: number
  totalOutstanding: string
  paymentsCollected: string
  creditSales: string
}

export interface CustomerReportRow {
  id: string
  name: string
  phone: string
  outstandingBalance: string
  paymentsInPeriod: string
  creditSalesInPeriod: string
}

export interface CustomerReport {
  summary: CustomerReportSummary
  customers: CustomerReportRow[]
}

export interface ProductReportSummary {
  productsSold: number
  totalQuantity: string
  totalRevenue: string
  lineItemCount: number
}

export interface ProductReportRow {
  productId: string
  productCode: string
  name: string
  unit: string
  quantitySold: string
  revenue: string
  lineItemCount: number
}

export interface ProductReport {
  summary: ProductReportSummary
  products: ProductReportRow[]
}

export interface OutstandingBalanceCustomer {
  id: string
  name: string
  phone: string
  outstandingBalance: string
}

export interface OutstandingBalancesReport {
  totalOutstanding: string
  customers: OutstandingBalanceCustomer[]
}
