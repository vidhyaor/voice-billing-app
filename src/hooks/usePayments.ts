import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { paymentService } from '@/services/paymentService'
import type { CreatePaymentInput, PaymentListParams } from '@/types'

export const PAYMENTS_KEY = ['payments'] as const

export function usePaymentList(params: PaymentListParams) {
  return useQuery({
    queryKey: [...PAYMENTS_KEY, 'list', params],
    queryFn: () => paymentService.list(params),
  })
}

export function useCreatePayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreatePaymentInput) => paymentService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PAYMENTS_KEY })
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      void queryClient.invalidateQueries({ queryKey: ['customers'] })
    },
  })
}
