import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, CardHeader, Input } from '@/components/ui'
import { useAuth } from '@/hooks'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'
import {
  hasRegisterErrors,
  validateRegisterForm,
  type RegisterFormErrors,
} from '@/utils/validation/register'

export function RegisterPage() {
  const navigate = useNavigate()
  const { register, isLoading, error, clearError } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<RegisterFormErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)

  function validateFields(): RegisterFormErrors {
    const errors = validateRegisterForm({
      name,
      email,
      password,
      confirmPassword,
    })
    setFieldErrors(errors)
    return errors
  }

  function clearFieldError(field: keyof RegisterFormErrors) {
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
    setApiError(null)
    clearError()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setApiError(null)
    clearError()

    const errors = validateFields()
    if (hasRegisterErrors(errors)) {
      return
    }

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      void navigate(ROUTES.DASHBOARD, { replace: true })
    } catch (err) {
      const error = err as ApiError
      setApiError(error.message ?? 'Unable to create account. Please try again.')
    }
  }

  const displayError = apiError ?? error

  return (
    <Card>
      <CardHeader
        title="Create account"
        description="Set up your Voice Billing account"
      />

      {displayError && (
        <Alert variant="error" className="mb-4">
          {displayError}
        </Alert>
      )}

      <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        <Input
          label="Name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            clearFieldError('name')
          }}
          onBlur={() => {
            const errors = validateRegisterForm({
              name,
              email,
              password,
              confirmPassword,
            })
            setFieldErrors((prev) => ({ ...prev, name: errors.name }))
          }}
          error={fieldErrors.name}
          disabled={isLoading}
        />

        <Input
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearFieldError('email')
          }}
          onBlur={() => {
            const errors = validateRegisterForm({
              name,
              email,
              password,
              confirmPassword,
            })
            setFieldErrors((prev) => ({ ...prev, email: errors.email }))
          }}
          error={fieldErrors.email}
          disabled={isLoading}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            clearFieldError('password')
          }}
          onBlur={() => {
            const errors = validateRegisterForm({
              name,
              email,
              password,
              confirmPassword,
            })
            setFieldErrors((prev) => ({ ...prev, password: errors.password }))
          }}
          error={fieldErrors.password}
          disabled={isLoading}
        />

        <Input
          label="Confirm password"
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value)
            clearFieldError('confirmPassword')
          }}
          onBlur={() => {
            const errors = validateRegisterForm({
              name,
              email,
              password,
              confirmPassword,
            })
            setFieldErrors((prev) => ({
              ...prev,
              confirmPassword: errors.confirmPassword,
            }))
          }}
          error={fieldErrors.confirmPassword}
          disabled={isLoading}
        />

        <Button type="submit" fullWidth isLoading={isLoading}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="font-medium text-indigo-600 hover:text-indigo-500"
        >
          Sign in
        </Link>
      </p>
    </Card>
  )
}
