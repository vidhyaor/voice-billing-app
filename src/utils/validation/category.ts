export interface CategoryFormValues {
  name: string
}

export interface CategoryFormErrors {
  name?: string
}

export function validateCategoryForm(
  values: CategoryFormValues,
): CategoryFormErrors {
  const errors: CategoryFormErrors = {}
  const name = values.name.trim()

  if (!name) {
    errors.name = 'Category name is required.'
  } else if (name.length > 100) {
    errors.name = 'Category name must be 100 characters or less.'
  }

  return errors
}

export function hasCategoryErrors(errors: CategoryFormErrors): boolean {
  return Boolean(errors.name)
}
