import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CreateCustomerInput,
  Customer,
  CustomerLedger,
  CustomerListParams,
  PaginatedApiResponse,
} from '@/types'

const CUSTOMERS_BASE = '/customers'

export const customerService = {
  async list(
    params?: CustomerListParams,
  ): Promise<PaginatedApiResponse<Customer>> {
    const { data } = await apiClient.get<PaginatedApiResponse<Customer>>(
      CUSTOMERS_BASE,
      { params },
    )
    return data
  },

  async getLedger(id: string): Promise<CustomerLedger> {
    const { data } = await apiClient.get<ApiSuccessResponse<CustomerLedger>>(
      `${CUSTOMERS_BASE}/${id}`,
    )
    return data.data
  },

  async create(input: CreateCustomerInput): Promise<Customer> {
    const { data } = await apiClient.post<ApiSuccessResponse<Customer>>(
      CUSTOMERS_BASE,
      input,
    )
    return data.data
  },
}
