import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { invoiceService } from '@/services/invoiceService'
import type { CreateInvoiceInput, InvoiceListParams } from '@/types'

export const INVOICES_KEY = ['invoices'] as const

export function useInvoiceList(params: InvoiceListParams) {
  return useQuery({
    queryKey: [...INVOICES_KEY, 'list', params],
    queryFn: () => invoiceService.list(params),
  })
}

export function useInvoice(id: string | undefined) {
  return useQuery({
    queryKey: [...INVOICES_KEY, 'detail', id],
    queryFn: () => invoiceService.getById(id!),
    enabled: Boolean(id),
  })
}

export function useCreateInvoice() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateInvoiceInput) => invoiceService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: INVOICES_KEY })
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      void queryClient.invalidateQueries({ queryKey: ['customers'] })
    },
  })
}
