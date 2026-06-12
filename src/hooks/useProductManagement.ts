import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { productService } from '@/services/productService'
import type {
  CreateProductInput,
  ProductListParams,
  UpdateProductInput,
} from '@/types'

const PRODUCTS_KEY = ['products'] as const

export function useProductList(params: ProductListParams) {
  return useQuery({
    queryKey: [...PRODUCTS_KEY, 'list', params],
    queryFn: () => productService.list(params),
  })
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: [...PRODUCTS_KEY, 'detail', id],
    queryFn: () => productService.getById(id!),
    enabled: Boolean(id),
  })
}

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateProductInput) => productService.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY })
    },
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateProductInput }) =>
      productService.update(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY })
    },
  })
}

export function useDeleteProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => productService.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY })
    },
  })
}
