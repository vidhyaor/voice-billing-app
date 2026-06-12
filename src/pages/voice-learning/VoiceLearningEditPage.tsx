import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { VoiceLearningForm } from '@/components/voice-learning'
import { Alert, Card, CardHeader, Spinner } from '@/components/ui'
import {
  useUpdateVoiceLearning,
  useVoiceLearning,
} from '@/hooks/useVoiceLearnings'
import { ROUTES } from '@/routes/paths'
import type { ApiError } from '@/types'
import { formatDateTime } from '@/utils/date'

export function VoiceLearningEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: learning, isLoading, isError } = useVoiceLearning(id)
  const updateLearning = useUpdateVoiceLearning()
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(values: { phrase: string; productId: string }) {
    if (!id || !learning) {
      return
    }

    setError(null)

    const input: { phrase?: string; productId?: string } = {}

    if (values.phrase !== learning.phrase) {
      input.phrase = values.phrase
    }

    if (values.productId !== learning.productId) {
      input.productId = values.productId
    }

    if (Object.keys(input).length === 0) {
      void navigate(ROUTES.VOICE_LEARNING)
      return
    }

    try {
      await updateLearning.mutateAsync({ id, input })
      void navigate(ROUTES.VOICE_LEARNING)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message ?? 'Failed to update mapping.')
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Spinner size="lg" className="text-indigo-600" />
      </div>
    )
  }

  if (isError || !learning) {
    return (
      <Alert variant="error">
        Voice learning mapping not found.{' '}
        <button
          type="button"
          onClick={() => void navigate(ROUTES.VOICE_LEARNING)}
          className="font-medium underline"
        >
          Back to list
        </button>
      </Alert>
    )
  }

  const lastUsedLabel = learning.lastUsedAt
    ? formatDateTime(learning.lastUsedAt)
    : 'Never'

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Edit Voice Learning Mapping
        </h2>
        <p className="mt-1 text-slate-500">
          Update the phrase or reassign it to a different product.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Mapping details"
          description={`Usage count: ${learning.usageCount} · Last used: ${lastUsedLabel}`}
        />

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <VoiceLearningForm
          key={learning.id}
          initialPhrase={learning.phrase}
          initialProduct={learning.product}
          submitLabel="Save Changes"
          isLoading={updateLearning.isPending}
          onSubmit={(values) => void handleSubmit(values)}
          onCancel={() => void navigate(ROUTES.VOICE_LEARNING)}
        />
      </Card>
    </div>
  )
}
