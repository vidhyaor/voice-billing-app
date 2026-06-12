import { type FormEvent, useState } from 'react'
import { Button, Input } from '@/components/ui'
import { PRODUCT_UNITS } from '@/constants/productUnits'
import type { Category } from '@/types'
import { cn } from '@/utils/cn'
import {
  hasProductErrors,
  productFormToInput,
  validateProductForm,
  type ProductFormErrors,
  type ProductFormValues,
} from '@/utils/validation/product'

interface ProductFormProps {
  categories: Category[]
  initialValues?: Partial<ProductFormValues>
  submitLabel: string
  isLoading?: boolean
  onSubmit: (values: ReturnType<typeof productFormToInput>) => void
  onCancel: () => void
}

const defaultValues: ProductFormValues = {
  productCode: '',
  name: '',
  description: '',
  categoryId: '',
  price: '',
  unit: 'PIECE',
  stockQuantity: '0',
  aliases: '',
}

export function ProductForm({
  categories,
  initialValues,
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>({
    ...defaultValues,
    ...initialValues,
  })
  const [errors, setErrors] = useState<ProductFormErrors>({})

  function updateField<K extends keyof ProductFormValues>(
    field: K,
    value: ProductFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateProductForm(values)
    setErrors(validationErrors)

    if (hasProductErrors(validationErrors)) {
      return
    }

    onSubmit(productFormToInput(values))
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Product Code"
          name="productCode"
          placeholder="e.g. PRD-001"
          value={values.productCode}
          onChange={(event) => updateField('productCode', event.target.value)}
          error={errors.productCode}
          disabled={isLoading}
        />
        <Input
          label="Product Name"
          name="name"
          placeholder="e.g. Basmati Rice"
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
          error={errors.name}
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Optional product description"
          value={values.description}
          onChange={(event) => updateField('description', event.target.value)}
          disabled={isLoading}
          className={cn(
            'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900',
            'placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
            errors.description ? 'border-red-500' : 'border-slate-300',
          )}
        />
        {errors.description && (
          <p className="mt-1.5 text-sm text-red-600">{errors.description}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Category
          </label>
          <select
            name="categoryId"
            value={values.categoryId}
            onChange={(event) => updateField('categoryId', event.target.value)}
            disabled={isLoading}
            className={cn(
              'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900',
              'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
              errors.categoryId ? 'border-red-500' : 'border-slate-300',
            )}
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p className="mt-1.5 text-sm text-red-600">{errors.categoryId}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Unit
          </label>
          <select
            name="unit"
            value={values.unit}
            onChange={(event) => updateField('unit', event.target.value)}
            disabled={isLoading}
            className={cn(
              'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900',
              'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
              errors.unit ? 'border-red-500' : 'border-slate-300',
            )}
          >
            {PRODUCT_UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
          {errors.unit && (
            <p className="mt-1.5 text-sm text-red-600">{errors.unit}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Price (₹)"
          name="price"
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
          value={values.price}
          onChange={(event) => updateField('price', event.target.value)}
          error={errors.price}
          disabled={isLoading}
        />
        <Input
          label="Stock Quantity"
          name="stockQuantity"
          type="number"
          min="0"
          step="1"
          placeholder="0"
          value={values.stockQuantity}
          onChange={(event) => updateField('stockQuantity', event.target.value)}
          error={errors.stockQuantity}
          disabled={isLoading}
        />
      </div>

      <Input
        label="Aliases"
        name="aliases"
        placeholder="Comma-separated names, e.g. arisi, rice"
        hint="Voice search and alternate names, separated by commas"
        value={values.aliases}
        onChange={(event) => updateField('aliases', event.target.value)}
        error={errors.aliases}
        disabled={isLoading}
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
