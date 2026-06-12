export interface CustomerFormValues {
  name: string
  phone: string
  address: string
}

export interface CustomerFormErrors {
  name?: string
  phone?: string
  address?: string
}

export function validateCustomerForm(
  values: CustomerFormValues,
): CustomerFormErrors {
  const errors: CustomerFormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Customer name is required.'
  } else if (values.name.trim().length > 200) {
    errors.name = 'Name must be 200 characters or less.'
  }

  const phone = values.phone.trim()
  if (!phone) {
    errors.phone = 'Phone number is required.'
  } else if (phone.length < 5 || phone.length > 20) {
    errors.phone = 'Phone must be between 5 and 20 characters.'
  }

  if (values.address.length > 500) {
    errors.address = 'Address must be 500 characters or less.'
  }

  return errors
}

export function hasCustomerErrors(errors: CustomerFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}

export function customerFormToInput(values: CustomerFormValues) {
  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    address: values.address.trim() || null,
  }
}
