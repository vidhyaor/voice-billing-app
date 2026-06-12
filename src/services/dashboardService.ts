import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  DashboardData,
  InvoiceListItem,
  OutstandingBalancesReport,
  PaginatedApiResponse,
  Payment,
  Product,
  SalesReport,
} from '@/types'
import { getTodayDateRange } from '@/utils/date'

const REPORTS_BASE = '/reports'

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    const { startDate, endDate } = getTodayDateRange()

    const [
      salesResponse,
      outstandingResponse,
      customersResponse,
      productsResponse,
      invoicesResponse,
      paymentsResponse,
    ] = await Promise.all([
      apiClient.get<ApiSuccessResponse<SalesReport>>(`${REPORTS_BASE}/sales`, {
        params: { startDate, endDate },
      }),
      apiClient.get<ApiSuccessResponse<OutstandingBalancesReport>>(
        `${REPORTS_BASE}/outstanding-balances`,
      ),
      apiClient.get<PaginatedApiResponse<{ id: string }>>('/customers', {
        params: { limit: 1 },
      }),
      apiClient.get<PaginatedApiResponse<Product>>('/products', {
        params: { limit: 1 },
      }),
      apiClient.get<PaginatedApiResponse<InvoiceListItem>>('/invoices', {
        params: {
          limit: 5,
          sortBy: 'createdAt',
          sortOrder: 'desc',
        },
      }),
      apiClient.get<PaginatedApiResponse<Payment>>('/payments', {
        params: { limit: 5 },
      }),
    ])

    const sales = salesResponse.data.data
    const outstanding = outstandingResponse.data.data

    return {
      todaySales: sales.summary.total,
      todayInvoiceCount: sales.summary.invoiceCount,
      outstandingBalance: outstanding.totalOutstanding,
      totalCustomers: customersResponse.data.meta.total,
      totalProducts: productsResponse.data.meta.total,
      recentInvoices: invoicesResponse.data.data,
      recentPayments: paymentsResponse.data.data,
    }
  },
}
