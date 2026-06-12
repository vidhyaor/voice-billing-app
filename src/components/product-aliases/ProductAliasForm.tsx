import { type FormEvent, useState } from 'react'
import { Button, Input } from '@/components/ui'
import {
  ProductPicker,
  type ProductPickerSelection,
} from '@/components/product-aliases/ProductPicker'
import type { ProductAliasProduct } from '@/types'
import {
  hasProductAliasErrors,
  validateProductAliasForm,
  type ProductAliasFormErrors,
} from '@/utils/validation/productAlias'

interface ProductAliasFormProps {
  initialAlias?: string
  initialProduct?: ProductAliasProduct | null
  submitLabel: string
  isLoading?: boolean
  requireProduct?: boolean
  onSubmit: (values: { alias: string; productId: string }) => void
  onCancel: () => void
}

export function ProductAliasForm({
  initialAlias = '',
  initialProduct = null,
  submitLabel,
  isLoading,
  requireProduct = true,
  onSubmit,
  onCancel,
}: ProductAliasFormProps) {
  const [alias, setAlias] = useState(initialAlias)
  const [selectedProduct, setSelectedProduct] =
    useState<ProductPickerSelection | null>(initialProduct)
  const [errors, setErrors] = useState<ProductAliasFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateProductAliasForm(
      {
        alias,
        productId: selectedProduct?.id ?? '',
      },
      { requireProduct },
    )
    setErrors(validationErrors)

    if (hasProductAliasErrors(validationErrors)) {
      return
    }

    onSubmit({
      alias: alias.trim(),
      productId: selectedProduct!.id,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <ProductPicker
        selectedProduct={selectedProduct}
        onSelect={setSelectedProduct}
        onClear={() => {
          setSelectedProduct(null)
          setErrors((prev) => ({ ...prev, productId: undefined }))
        }}
        error={errors.productId}
        disabled={isLoading}
      />

      <Input
        label="Alias"
        name="alias"
        placeholder="e.g. chaya, tea, ചായ"
        value={alias}
        onChange={(event) => {
          setAlias(event.target.value)
          setErrors((prev) => ({ ...prev, alias: undefined }))
        }}
        error={errors.alias}
        disabled={isLoading}
        autoFocus={Boolean(selectedProduct)}
      />

      <p className="text-xs text-slate-500">
        Aliases help voice search match spoken product names in English or
        Malayalam.
      </p>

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
