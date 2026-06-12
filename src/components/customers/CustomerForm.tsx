import { type FormEvent, useState } from 'react'
import { Button, Input } from '@/components/ui'
import { cn } from '@/utils/cn'
import {
  customerFormToInput,
  hasCustomerErrors,
  validateCustomerForm,
  type CustomerFormErrors,
  type CustomerFormValues,
} from '@/utils/validation/customer'

interface CustomerFormProps {
  initialValues?: Partial<CustomerFormValues>
  submitLabel: string
  isLoading?: boolean
  onSubmit: (values: ReturnType<typeof customerFormToInput>) => void
  onCancel: () => void
}

const defaultValues: CustomerFormValues = {
  name: '',
  phone: '',
  address: '',
}

export function CustomerForm({
  initialValues,
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: CustomerFormProps) {
  const [values, setValues] = useState<CustomerFormValues>({
    ...defaultValues,
    ...initialValues,
  })
  const [errors, setErrors] = useState<CustomerFormErrors>({})

  function updateField<K extends keyof CustomerFormValues>(
    field: K,
    value: CustomerFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateCustomerForm(values)
    setErrors(validationErrors)

    if (hasCustomerErrors(validationErrors)) {
      return
    }

    onSubmit(customerFormToInput(values))
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <Input
        label="Customer Name"
        name="name"
        placeholder="e.g. Rajesh Kumar"
        value={values.name}
        onChange={(event) => updateField('name', event.target.value)}
        error={errors.name}
        disabled={isLoading}
        autoFocus
      />

      <Input
        label="Phone"
        name="phone"
        type="tel"
        placeholder="e.g. 9876543210"
        value={values.phone}
        onChange={(event) => updateField('phone', event.target.value)}
        error={errors.phone}
        disabled={isLoading}
      />

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Address
        </label>
        <textarea
          name="address"
          rows={3}
          placeholder="Optional address"
          value={values.address}
          onChange={(event) => updateField('address', event.target.value)}
          disabled={isLoading}
          className={cn(
            'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900',
            'placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
            errors.address ? 'border-red-500' : 'border-slate-300',
          )}
        />
        {errors.address && (
          <p className="mt-1.5 text-sm text-red-600">{errors.address}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" isLoading={isLoading}>
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
