export interface VoiceLearningFormValues {
  phrase: string
  productId: string
}

export interface VoiceLearningFormErrors {
  phrase?: string
  productId?: string
}

export function validateVoiceLearningForm(
  values: VoiceLearningFormValues,
): VoiceLearningFormErrors {
  const errors: VoiceLearningFormErrors = {}
  const phrase = values.phrase.trim()

  if (!phrase) {
    errors.phrase = 'Phrase is required.'
  } else if (phrase.length > 200) {
    errors.phrase = 'Phrase must be 200 characters or less.'
  }

  if (!values.productId) {
    errors.productId = 'Please select a product.'
  }

  return errors
}

export function hasVoiceLearningErrors(
  errors: VoiceLearningFormErrors,
): boolean {
  return Object.values(errors).some(Boolean)
}
