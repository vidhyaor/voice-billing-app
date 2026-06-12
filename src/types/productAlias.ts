export interface ProductAliasProduct {
  id: string
  productCode: string
  name: string
}

export interface ProductAlias {
  id: string
  alias: string
  usageCount: number
  productId: string
  product: ProductAliasProduct
  createdAt: string
}

export type ProductAliasSortField = 'alias' | 'usageCount' | 'createdAt'

export interface ProductAliasListParams {
  page?: number
  limit?: number
  productId?: string
  q?: string
  sortBy?: ProductAliasSortField
  sortOrder?: 'asc' | 'desc'
}

export interface CreateProductAliasInput {
  productId: string
  alias: string
}

export interface UpdateProductAliasInput {
  alias?: string
  productId?: string
}
