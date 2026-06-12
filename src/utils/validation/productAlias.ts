export interface ProductAliasFormValues {
  alias: string
  productId: string
}

export interface ProductAliasFormErrors {
  alias?: string
  productId?: string
}

export function validateProductAliasForm(
  values: ProductAliasFormValues,
  options?: { requireProduct?: boolean },
): ProductAliasFormErrors {
  const errors: ProductAliasFormErrors = {}
  const requireProduct = options?.requireProduct ?? true

  const alias = values.alias.trim()

  if (!alias) {
    errors.alias = 'Alias is required.'
  } else if (alias.length > 200) {
    errors.alias = 'Alias must be 200 characters or less.'
  }

  if (requireProduct && !values.productId) {
    errors.productId = 'Please select a product.'
  }

  return errors
}

export function hasProductAliasErrors(errors: ProductAliasFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}
