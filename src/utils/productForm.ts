import { formatAliasesForInput } from '@/utils/validation/product'
import type { ProductFormValues } from '@/utils/validation/product'

export function productToFormValues(product: {
  productCode: string
  name: string
  description: string | null
  categoryId: string
  price: string
  unit: string
  stockQuantity: number
  aliases: string[]
}): ProductFormValues {
  return {
    productCode: product.productCode,
    name: product.name,
    description: product.description ?? '',
    categoryId: product.categoryId,
    price: product.price,
    unit: product.unit,
    stockQuantity: String(product.stockQuantity),
    aliases: formatAliasesForInput(product.aliases),
  }
}
