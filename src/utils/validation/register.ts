export interface RegisterFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface RegisterFormErrors {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateRegisterForm(
  values: RegisterFormValues,
): RegisterFormErrors {
  const errors: RegisterFormErrors = {}

  const name = values.name.trim()
  const email = values.email.trim()

  if (!name) {
    errors.name = 'Name is required.'
  } else if (name.length > 200) {
    errors.name = 'Name must be 200 characters or less.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  } else if (values.password.length > 128) {
    errors.password = 'Password must be 128 characters or less.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

export function hasRegisterErrors(errors: RegisterFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}
