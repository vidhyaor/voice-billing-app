import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  CreateProductAliasInput,
  PaginatedApiResponse,
  ProductAlias,
  ProductAliasListParams,
  UpdateProductAliasInput,
} from '@/types'

const PRODUCT_ALIASES_BASE = '/product-aliases'

export const productAliasService = {
  async list(
    params?: ProductAliasListParams,
  ): Promise<PaginatedApiResponse<ProductAlias>> {
    const { data } = await apiClient.get<PaginatedApiResponse<ProductAlias>>(
      PRODUCT_ALIASES_BASE,
      { params },
    )
    return data
  },

  async create(input: CreateProductAliasInput): Promise<ProductAlias> {
    const { data } = await apiClient.post<ApiSuccessResponse<ProductAlias>>(
      PRODUCT_ALIASES_BASE,
      input,
    )
    return data.data
  },

  async update(
    id: string,
    input: UpdateProductAliasInput,
  ): Promise<ProductAlias> {
    const { data } = await apiClient.put<ApiSuccessResponse<ProductAlias>>(
      `${PRODUCT_ALIASES_BASE}/${id}`,
      input,
    )
    return data.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${PRODUCT_ALIASES_BASE}/${id}`)
  },
}
