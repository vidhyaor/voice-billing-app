import { useMutation } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { Alert, Button, Spinner } from '@/components/ui'
import {
  useVoiceRecognition,
  VOICE_LANGUAGE_LABELS,
} from '@/hooks/useVoiceRecognition'
import { productService } from '@/services/productService'
import { voiceService } from '@/services/voiceService'
import type { Product, VoiceLanguage, VoiceMatch } from '@/types'
import { cn } from '@/utils/cn'

interface VoiceSearchProps {
  /** Called when the user picks a matched product — wired to billing `addProduct`. */
  onProductSelect: (product: Product, quantity?: number) => void
  className?: string
}

const languageOptions: VoiceLanguage[] = ['en', 'ml']

const sourceLabels: Record<VoiceMatch['source'], string> = {
  name: 'Name',
  code: 'Code',
  alias: 'Alias',
  learning: 'Learned',
}

export function VoiceSearch({ onProductSelect, className }: VoiceSearchProps) {
  const [matches, setMatches] = useState<VoiceMatch[]>([])
  const [parsedQuantity, setParsedQuantity] = useState(1)
  const [processError, setProcessError] = useState<string | null>(null)
  const [selectingId, setSelectingId] = useState<string | null>(null)

  const {
    language,
    setLanguage,
    isListening,
    isSupported,
    error: recognitionError,
    liveTranscript,
    startRecording,
    stopRecording,
    resetTranscript,
  } = useVoiceRecognition('en')

  const voiceMutation = useMutation({
    mutationFn: voiceService.processVoice,
    onSuccess: (result) => {
      setMatches(result.matches ?? [])
      setParsedQuantity(result.quantity > 0 ? result.quantity : 1)
      setProcessError(null)
    },
    onError: (error: { message?: string }) => {
      setMatches([])
      setProcessError(error.message ?? 'Failed to process voice input.')
    },
  })

  const processTranscript = useCallback(
    (text: string) => {
      if (!text) {
        setProcessError('No speech detected. Please try again.')
        return
      }

      voiceMutation.mutate({ text, limit: 5 })
    },
    [voiceMutation],
  )

  const handleStartRecording = useCallback(() => {
    setMatches([])
    setProcessError(null)
    resetTranscript()
    startRecording()
  }, [resetTranscript, startRecording])

  const handleStopRecording = useCallback(() => {
    const text = stopRecording()
    processTranscript(text)
  }, [processTranscript, stopRecording])

  const handleMicrophoneClick = useCallback(() => {
    if (isListening) {
      handleStopRecording()
      return
    }

    handleStartRecording()
  }, [handleStartRecording, handleStopRecording, isListening])

  const handleMatchSelect = useCallback(
    async (match: VoiceMatch) => {
      setSelectingId(match.productId)
      setProcessError(null)

      try {
        const product = await productService.getById(match.productId)
        onProductSelect(product, parsedQuantity)
        setMatches([])
        resetTranscript()
      } catch {
        setProcessError('Failed to load product details. Please try again.')
      } finally {
        setSelectingId(null)
      }
    },
    [onProductSelect, parsedQuantity, resetTranscript],
  )

  const displayError = recognitionError ?? processError
  const isProcessing = voiceMutation.isPending

  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex flex-wrap items-center gap-2">
        {languageOptions.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            disabled={isListening || isProcessing}
            className={cn(
              'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
              language === option
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900',
              (isListening || isProcessing) && 'cursor-not-allowed opacity-60',
            )}
          >
            {VOICE_LANGUAGE_LABELS[option]}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
        <button
          type="button"
          onClick={handleMicrophoneClick}
          disabled={!isSupported || isProcessing}
          aria-label={isListening ? 'Stop recording' : 'Start recording'}
          className={cn(
            'flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
            isListening
              ? 'border-red-300 bg-red-50 text-red-600 shadow-lg shadow-red-100'
              : 'border-indigo-200 bg-white text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50',
            (!isSupported || isProcessing) && 'cursor-not-allowed opacity-50',
          )}
        >
          <MicrophoneIcon isActive={isListening} />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={!isSupported || isListening || isProcessing}
            onClick={handleStartRecording}
          >
            Start Recording
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            disabled={!isSupported || !isListening || isProcessing}
            onClick={handleStopRecording}
          >
            Stop Recording
          </Button>
        </div>
      </div>

      {!isSupported && (
        <Alert variant="warning">
          Voice recognition is not supported in this browser. Use Chrome or Edge
          for best results.
        </Alert>
      )}

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
          Live Transcription
        </p>
        <p
          className={cn(
            'min-h-12 text-sm leading-relaxed',
            liveTranscript ? 'text-slate-900' : 'text-slate-400',
          )}
        >
          {liveTranscript ||
            (isListening
              ? `Listening in ${VOICE_LANGUAGE_LABELS[language]}...`
              : 'Press the microphone or Start Recording to speak')}
        </p>
        {isListening && (
          <div className="mt-3 flex items-center gap-2 text-xs text-indigo-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" />
            </span>
            Recording — {VOICE_LANGUAGE_LABELS[language]}
          </div>
        )}
      </div>

      {voiceMutation.isSuccess && parsedQuantity > 1 && matches.length > 0 && (
        <p className="text-sm text-slate-600">
          Detected quantity:{' '}
          <span className="font-semibold text-slate-900">{parsedQuantity}</span>
        </p>
      )}

      {displayError && <Alert variant="error">{displayError}</Alert>}

      {isProcessing && (
        <div className="flex items-center justify-center gap-2 py-4 text-sm text-slate-500">
          <Spinner size="sm" className="text-indigo-600" />
          Finding matching products...
        </div>
      )}

      {matches.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">Matching products</p>
          <ul className="max-h-56 space-y-2 overflow-y-auto">
            {matches.map((match) => (
              <li key={`${match.productId}-${match.matchedText}`}>
                <button
                  type="button"
                  disabled={selectingId === match.productId}
                  onClick={() => void handleMatchSelect(match)}
                  className={cn(
                    'w-full rounded-lg border border-slate-200 bg-white p-3 text-left transition-colors',
                    'hover:border-indigo-300 hover:bg-indigo-50/50',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                    selectingId === match.productId && 'opacity-60',
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {match.productName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Matched: {match.matchedText}
                      </p>
                      <span className="mt-1 inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                        {sourceLabels[match.source]}
                      </span>
                    </div>
                    <div className="shrink-0 text-right">
                      {selectingId === match.productId ? (
                        <Spinner size="sm" className="text-indigo-600" />
                      ) : (
                        <p className="text-xs font-medium text-indigo-600">
                          Score {match.score.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {voiceMutation.isSuccess &&
        matches.length === 0 &&
        !isProcessing &&
        liveTranscript && (
          <Alert variant="info">
            No matching products found for your voice input.
          </Alert>
        )}
    </div>
  )
}

function MicrophoneIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg
      className={cn('h-7 w-7', isActive && 'animate-pulse')}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
      />
    </svg>
  )
}
