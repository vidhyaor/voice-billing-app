import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Card, CardHeader, Input } from '@/components/ui'
import { useAuth } from '@/hooks'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'
import {
  hasLoginErrors,
  validateLoginForm,
  type LoginFormErrors,
} from '@/utils/validation/login'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoading, error, clearError } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({})
  const [apiError, setApiError] = useState<string | null>(null)

  function validateFields(): LoginFormErrors {
    const errors = validateLoginForm({ email, password })
    setFieldErrors(errors)
    return errors
  }

  function handleEmailChange(value: string) {
    setEmail(value)
    setFieldErrors((prev) => ({ ...prev, email: undefined }))
    setApiError(null)
    clearError()
  }

  function handlePasswordChange(value: string) {
    setPassword(value)
    setFieldErrors((prev) => ({ ...prev, password: undefined }))
    setApiError(null)
    clearError()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setApiError(null)
    clearError()

    const errors = validateFields()
    if (hasLoginErrors(errors)) {
      return
    }

    try {
      await login({ email: email.trim(), password })
      void navigate(ROUTES.DASHBOARD, { replace: true })
    } catch (err) {
      const error = err as ApiError
      setApiError(error.message ?? 'Unable to sign in. Please try again.')
    }
  }

  const displayError = apiError ?? error

  return (
    <Card>
      <CardHeader
        title="Sign in"
        description="Access your Voice Billing dashboard"
      />

      {displayError && (
        <Alert variant="error" className="mb-4">
          {displayError}
        </Alert>
      )}

      <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => handleEmailChange(event.target.value)}
          onBlur={() => {
            const errors = validateLoginForm({ email, password })
            setFieldErrors((prev) => ({ ...prev, email: errors.email }))
          }}
          error={fieldErrors.email}
          disabled={isLoading}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => handlePasswordChange(event.target.value)}
          onBlur={() => {
            const errors = validateLoginForm({ email, password })
            setFieldErrors((prev) => ({ ...prev, password: errors.password }))
          }}
          error={fieldErrors.password}
          disabled={isLoading}
        />

        <Button type="submit" fullWidth isLoading={isLoading}>
          Sign in
        </Button>
      </form>
    </Card>
  )
}
