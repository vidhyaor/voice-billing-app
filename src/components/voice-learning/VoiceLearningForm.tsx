import { type FormEvent, useState } from 'react'
import {
  ProductPicker,
  type ProductPickerSelection,
} from '@/components/product-aliases/ProductPicker'
import { Button, Input } from '@/components/ui'
import type { VoiceLearningProduct } from '@/types'
import {
  hasVoiceLearningErrors,
  validateVoiceLearningForm,
  type VoiceLearningFormErrors,
} from '@/utils/validation/voiceLearning'

interface VoiceLearningFormProps {
  initialPhrase?: string
  initialProduct?: VoiceLearningProduct | null
  submitLabel: string
  isLoading?: boolean
  onSubmit: (values: { phrase: string; productId: string }) => void
  onCancel: () => void
}

export function VoiceLearningForm({
  initialPhrase = '',
  initialProduct = null,
  submitLabel,
  isLoading,
  onSubmit,
  onCancel,
}: VoiceLearningFormProps) {
  const [phrase, setPhrase] = useState(initialPhrase)
  const [selectedProduct, setSelectedProduct] =
    useState<ProductPickerSelection | null>(initialProduct)
  const [errors, setErrors] = useState<VoiceLearningFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateVoiceLearningForm({
      phrase,
      productId: selectedProduct?.id ?? '',
    })
    setErrors(validationErrors)

    if (hasVoiceLearningErrors(validationErrors)) {
      return
    }

    onSubmit({
      phrase: phrase.trim(),
      productId: selectedProduct!.id,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
      <Input
        label="Phrase"
        name="phrase"
        placeholder="Spoken phrase learned from voice search"
        value={phrase}
        onChange={(event) => {
          setPhrase(event.target.value)
          setErrors((prev) => ({ ...prev, phrase: undefined }))
        }}
        error={errors.phrase}
        disabled={isLoading}
        autoFocus
      />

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

      <p className="text-xs text-slate-500">
        Mappings are created automatically when voice search finds a strong
        match. Edit the phrase or product assignment here if needed.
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
