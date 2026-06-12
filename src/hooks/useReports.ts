import { useQuery } from '@tanstack/react-query'
import { reportService } from '@/services/reportService'
import type { ReportDateRangeParams } from '@/types'

export const REPORTS_KEY = ['reports'] as const

export function useSalesReport(params: ReportDateRangeParams) {
  return useQuery({
    queryKey: [...REPORTS_KEY, 'sales', params],
    queryFn: () => reportService.getSalesReport(params),
  })
}

export function useCustomerReport(params: ReportDateRangeParams) {
  return useQuery({
    queryKey: [...REPORTS_KEY, 'customers', params],
    queryFn: () => reportService.getCustomerReport(params),
  })
}

export function useProductReport(params: ReportDateRangeParams) {
  return useQuery({
    queryKey: [...REPORTS_KEY, 'products', params],
    queryFn: () => reportService.getProductReport(params),
  })
}
