import { useQuery } from '@tanstack/react-query'
import { productService } from '@/services/productService'

export function useProducts(searchQuery: string) {
  const trimmedQuery = searchQuery.trim()

  return useQuery({
    queryKey: ['products', 'billing', trimmedQuery || 'list'],
    queryFn: () =>
      productService.list({
        q: trimmedQuery || undefined,
        limit: 20,
        sortBy: 'name',
        sortOrder: 'asc',
      }),
  })
}
