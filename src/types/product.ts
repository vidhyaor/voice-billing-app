export interface ProductCategory {
  id: string
  name: string
}

export interface Product {
  id: string
  productCode: string
  name: string
  description: string | null
  price: string
  unit: string
  aliases: string[]
  stockQuantity: number
  categoryId: string
  category: ProductCategory
  createdAt: string
  updatedAt: string
}

export type ProductSortField =
  | 'name'
  | 'price'
  | 'stockQuantity'
  | 'productCode'
  | 'createdAt'
  | 'updatedAt'

export type SortOrder = 'asc' | 'desc'

export interface CreateProductInput {
  productCode: string
  name: string
  description?: string | null
  price: number
  unit?: string
  aliases?: string[]
  stockQuantity?: number
  categoryId: string
}

export interface UpdateProductInput {
  productCode?: string
  name?: string
  description?: string | null
  price?: number
  unit?: string
  aliases?: string[]
  stockQuantity?: number
  categoryId?: string
}

export interface ProductListParams {
  page?: number
  limit?: number
  q?: string
  name?: string
  categoryId?: string
  productCode?: string
  unit?: string
  minPrice?: number
  maxPrice?: number
  inStock?: 'true' | 'false'
  sortBy?: ProductSortField
  sortOrder?: SortOrder
}
