import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CreatePaymentInput,
  PaginatedApiResponse,
  Payment,
  PaymentListParams,
} from '@/types'

const PAYMENTS_BASE = '/payments'

export const paymentService = {
  async list(
    params?: PaymentListParams,
  ): Promise<PaginatedApiResponse<Payment>> {
    const { data } = await apiClient.get<PaginatedApiResponse<Payment>>(
      PAYMENTS_BASE,
      { params },
    )
    return data
  },

  async create(input: CreatePaymentInput): Promise<Payment> {
    const { data } = await apiClient.post<ApiSuccessResponse<Payment>>(
      PAYMENTS_BASE,
      input,
    )
    return data.data
  },
}
