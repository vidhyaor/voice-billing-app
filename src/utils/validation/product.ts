export interface ProductFormValues {
  productCode: string
  name: string
  description: string
  categoryId: string
  price: string
  unit: string
  stockQuantity: string
  aliases: string
}

export interface ProductFormErrors {
  productCode?: string
  name?: string
  description?: string
  categoryId?: string
  price?: string
  unit?: string
  stockQuantity?: string
  aliases?: string
}

export function parseAliasesInput(value: string): string[] {
  return value
    .split(',')
    .map((alias) => alias.trim())
    .filter(Boolean)
}

export function formatAliasesForInput(aliases: string[]): string {
  return aliases.join(', ')
}

export function validateProductForm(
  values: ProductFormValues,
): ProductFormErrors {
  const errors: ProductFormErrors = {}

  if (!values.productCode.trim()) {
    errors.productCode = 'Product code is required.'
  } else if (values.productCode.trim().length > 50) {
    errors.productCode = 'Product code must be 50 characters or less.'
  }

  if (!values.name.trim()) {
    errors.name = 'Product name is required.'
  } else if (values.name.trim().length > 200) {
    errors.name = 'Product name must be 200 characters or less.'
  }

  if (values.description.length > 2000) {
    errors.description = 'Description must be 2000 characters or less.'
  }

  if (!values.categoryId) {
    errors.categoryId = 'Category is required.'
  }

  const price = Number.parseFloat(values.price)
  if (!values.price.trim()) {
    errors.price = 'Price is required.'
  } else if (Number.isNaN(price) || price <= 0) {
    errors.price = 'Price must be greater than 0.'
  }

  if (!values.unit.trim()) {
    errors.unit = 'Unit is required.'
  }

  const stock = Number.parseInt(values.stockQuantity, 10)
  if (!values.stockQuantity.trim()) {
    errors.stockQuantity = 'Stock quantity is required.'
  } else if (Number.isNaN(stock) || stock < 0) {
    errors.stockQuantity = 'Stock quantity must be 0 or greater.'
  }

  const aliases = parseAliasesInput(values.aliases)
  if (aliases.some((alias) => alias.length > 100)) {
    errors.aliases = 'Each alias must be 100 characters or less.'
  }

  return errors
}

export function hasProductErrors(errors: ProductFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}

export function productFormToInput(values: ProductFormValues) {
  return {
    productCode: values.productCode.trim(),
    name: values.name.trim(),
    description: values.description.trim() || null,
    categoryId: values.categoryId,
    price: Number.parseFloat(values.price),
    unit: values.unit.trim(),
    stockQuantity: Number.parseInt(values.stockQuantity, 10),
    aliases: parseAliasesInput(values.aliases),
  }
}
