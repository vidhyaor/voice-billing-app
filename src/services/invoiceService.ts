import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CreateInvoiceInput,
  Invoice,
  InvoiceListItem,
  InvoiceListParams,
  PaginatedApiResponse,
} from '@/types'

const INVOICES_BASE = '/invoices'

export const invoiceService = {
  async list(
    params?: InvoiceListParams,
  ): Promise<PaginatedApiResponse<InvoiceListItem>> {
    const { data } = await apiClient.get<PaginatedApiResponse<InvoiceListItem>>(
      INVOICES_BASE,
      { params },
    )
    return data
  },

  async create(input: CreateInvoiceInput): Promise<Invoice> {
    const { data } = await apiClient.post<ApiSuccessResponse<Invoice>>(
      INVOICES_BASE,
      input,
    )
    return data.data
  },

  async getById(id: string): Promise<Invoice> {
    const { data } = await apiClient.get<ApiSuccessResponse<Invoice>>(
      `${INVOICES_BASE}/${id}`,
    )
    return data.data
  },
}
