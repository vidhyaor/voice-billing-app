import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { productAliasService } from '@/services/productAliasService'
import type {
  CreateProductAliasInput,
  PaginatedApiResponse,
  ProductAlias,
  ProductAliasListParams,
  UpdateProductAliasInput,
} from '@/types'

export const PRODUCT_ALIASES_KEY = ['product-aliases'] as const

export function useProductAliasList(params: ProductAliasListParams) {
  return useQuery({
    queryKey: [...PRODUCT_ALIASES_KEY, 'list', params],
    queryFn: () => productAliasService.list(params),
  })
}

export function useProductAlias(id: string | undefined) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: [...PRODUCT_ALIASES_KEY, 'detail', id],
    queryFn: async () => {
      const listQueries = queryClient.getQueriesData<
        PaginatedApiResponse<ProductAlias>
      >({ queryKey: [...PRODUCT_ALIASES_KEY, 'list'] })

      for (const [, response] of listQueries) {
        const match = response?.data.find((item) => item.id === id)
        if (match) {
          return match
        }
      }

      let page = 1
      let totalPages = 1

      while (page <= totalPages) {
        const result = await productAliasService.list({ page, limit: 100 })
        totalPages = result.meta.totalPages
        const match = result.data.find((item) => item.id === id)
        if (match) {
          return match
        }
        page += 1
      }

      throw new Error('Product alias not found')
    },
    enabled: Boolean(id),
    retry: false,
  })
}

export function useCreateProductAlias() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateProductAliasInput) =>
      productAliasService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCT_ALIASES_KEY })
    },
  })
}

export function useUpdateProductAlias() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string
      input: UpdateProductAliasInput
    }) => productAliasService.update(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCT_ALIASES_KEY })
    },
  })
}

export function useDeleteProductAlias() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => productAliasService.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCT_ALIASES_KEY })
    },
  })
}
