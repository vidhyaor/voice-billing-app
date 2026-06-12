import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { customerService } from '@/services/customerService'
import { invoiceService } from '@/services/invoiceService'
import type { CreateCustomerInput, CustomerListParams } from '@/types'

const CUSTOMERS_KEY = ['customers'] as const

export function useCustomerList(params: CustomerListParams) {
  return useQuery({
    queryKey: [...CUSTOMERS_KEY, 'list', params],
    queryFn: () => customerService.list(params),
  })
}

export function useCustomerLedger(id: string | undefined) {
  return useQuery({
    queryKey: [...CUSTOMERS_KEY, 'ledger', id],
    queryFn: () => customerService.getLedger(id!),
    enabled: Boolean(id),
  })
}

export function useCustomerInvoices(customerId: string | undefined) {
  return useQuery({
    queryKey: [...CUSTOMERS_KEY, 'invoices', customerId],
    queryFn: () =>
      invoiceService.list({
        customerId,
        limit: 20,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      }),
    enabled: Boolean(customerId),
  })
}

export function useCreateCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateCustomerInput) => customerService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CUSTOMERS_KEY })
    },
  })
}
