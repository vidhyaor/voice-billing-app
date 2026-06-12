import { type FormEvent, useState } from 'react'
import { Button, Input } from '@/components/ui'
import {
  hasCategoryErrors,
  validateCategoryForm,
  type CategoryFormErrors,
} from '@/utils/validation/category'

interface CategoryFormProps {
  initialName?: string
  submitLabel: string
  isLoading?: boolean
  onSubmit: (name: string) => void
  onCancel: () => void
}

export function CategoryForm({
  initialName = '',
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  const [name, setName] = useState(initialName)
  const [errors, setErrors] = useState<CategoryFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateCategoryForm({ name })
    setErrors(validationErrors)

    if (hasCategoryErrors(validationErrors)) {
      return
    }

    onSubmit(name.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <Input
        label="Category Name"
        name="name"
        placeholder="e.g. Groceries"
        value={name}
        onChange={(event) => {
          setName(event.target.value)
          setErrors((prev) => ({ ...prev, name: undefined }))
        }}
        error={errors.name}
        disabled={isLoading}
        autoFocus
      />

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
