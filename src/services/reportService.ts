import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CustomerReport,
  ProductReport,
  ReportDateRangeParams,
  SalesReport,
} from '@/types'

const REPORTS_BASE = '/reports'

export const reportService = {
  async getSalesReport(
    params?: ReportDateRangeParams,
  ): Promise<SalesReport> {
    const { data } = await apiClient.get<ApiSuccessResponse<SalesReport>>(
      `${REPORTS_BASE}/sales`,
      { params },
    )
    return data.data
  },

  async getCustomerReport(
    params?: ReportDateRangeParams,
  ): Promise<CustomerReport> {
    const { data } = await apiClient.get<ApiSuccessResponse<CustomerReport>>(
      `${REPORTS_BASE}/customers`,
      { params },
    )
    return data.data
  },

  async getProductReport(
    params?: ReportDateRangeParams,
  ): Promise<ProductReport> {
    const { data } = await apiClient.get<ApiSuccessResponse<ProductReport>>(
      `${REPORTS_BASE}/products`,
      { params },
    )
    return data.data
  },
}
