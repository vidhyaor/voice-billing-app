import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  Category,
  CategoryListParams,
  CreateCategoryInput,
  PaginatedApiResponse,
  UpdateCategoryInput,
} from '@/types'

const CATEGORIES_BASE = '/categories'

export const categoryService = {
  async list(
    params?: CategoryListParams,
  ): Promise<PaginatedApiResponse<Category>> {
    const { data } = await apiClient.get<PaginatedApiResponse<Category>>(
      CATEGORIES_BASE,
      { params },
    )
    return data
  },

  async getById(id: string): Promise<Category> {
    const { data } = await apiClient.get<ApiSuccessResponse<Category>>(
      `${CATEGORIES_BASE}/${id}`,
    )
    return data.data
  },

  async create(input: CreateCategoryInput): Promise<Category> {
    const { data } = await apiClient.post<ApiSuccessResponse<Category>>(
      CATEGORIES_BASE,
      input,
    )
    return data.data
  },

  async update(id: string, input: UpdateCategoryInput): Promise<Category> {
    const { data } = await apiClient.put<ApiSuccessResponse<Category>>(
      `${CATEGORIES_BASE}/${id}`,
      input,
    )
    return data.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${CATEGORIES_BASE}/${id}`)
  },
}
