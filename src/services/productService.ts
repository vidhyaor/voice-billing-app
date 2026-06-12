import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CreateProductInput,
  PaginatedApiResponse,
  Product,
  ProductListParams,
  UpdateProductInput,
} from '@/types'

const PRODUCTS_BASE = '/products'

export const productService = {
  async list(
    params?: ProductListParams,
  ): Promise<PaginatedApiResponse<Product>> {
    const { data } = await apiClient.get<PaginatedApiResponse<Product>>(
      PRODUCTS_BASE,
      { params },
    )
    return data
  },

  async getById(id: string): Promise<Product> {
    const { data } = await apiClient.get<ApiSuccessResponse<Product>>(
      `${PRODUCTS_BASE}/${id}`,
    )
    return data.data
  },

  async create(input: CreateProductInput): Promise<Product> {
    const { data } = await apiClient.post<ApiSuccessResponse<Product>>(
      PRODUCTS_BASE,
      input,
    )
    return data.data
  },

  async update(id: string, input: UpdateProductInput): Promise<Product> {
    const { data } = await apiClient.put<ApiSuccessResponse<Product>>(
      `${PRODUCTS_BASE}/${id}`,
      input,
    )
    return data.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${PRODUCTS_BASE}/${id}`)
  },
}
