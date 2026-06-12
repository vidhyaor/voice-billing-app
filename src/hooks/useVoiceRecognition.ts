import { useCallback, useEffect, useRef, useState } from 'react'
import type { VoiceLanguage } from '@/types'

interface SpeechRecognitionResultLike {
  isFinal: boolean
  0: { transcript: string }
}

interface SpeechRecognitionEventLike {
  resultIndex: number
  results: ArrayLike<SpeechRecognitionResultLike>
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: { error?: string }) => void) | null
  onend: (() => void) | null
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike

export const VOICE_LANGUAGE_CODES: Record<VoiceLanguage, string> = {
  en: 'en-IN',
  ml: 'ml-IN',
}

export const VOICE_LANGUAGE_LABELS: Record<VoiceLanguage, string> = {
  en: 'English',
  ml: 'Malayalam',
}

function getSpeechRecognition(): SpeechRecognitionConstructor | null {
  const windowWithSpeech = window as Window & {
    SpeechRecognition?: SpeechRecognitionConstructor
    webkitSpeechRecognition?: SpeechRecognitionConstructor
  }

  return (
    windowWithSpeech.SpeechRecognition ??
    windowWithSpeech.webkitSpeechRecognition ??
    null
  )
}

export function useVoiceRecognition(initialLanguage: VoiceLanguage = 'en') {
  const [language, setLanguage] = useState<VoiceLanguage>(initialLanguage)
  const [isListening, setIsListening] = useState(false)
  const [isSupported] = useState(() => Boolean(getSpeechRecognition()))
  const [error, setError] = useState<string | null>(null)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const shouldListenRef = useRef(false)
  const finalTranscriptRef = useRef('')
  const interimTranscriptRef = useRef('')

  const resetTranscript = useCallback(() => {
    finalTranscriptRef.current = ''
    interimTranscriptRef.current = ''
    setTranscript('')
    setInterimTranscript('')
  }, [])

  useEffect(() => {
    const SpeechRecognition = getSpeechRecognition()

    if (!SpeechRecognition) {
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = VOICE_LANGUAGE_CODES[language]

    recognition.onresult = (event) => {
      let interim = ''

      for (let index = event.resultIndex; index < event.results.length; index++) {
        const result = event.results[index]
        const spokenText = result[0].transcript

        if (result.isFinal) {
          finalTranscriptRef.current += spokenText
          setTranscript(finalTranscriptRef.current)
        } else {
          interim += spokenText
        }
      }

      interimTranscriptRef.current = interim
      setInterimTranscript(interim)
    }

    recognition.onerror = (event) => {
      if (event.error === 'aborted' || event.error === 'no-speech') {
        return
      }

      setError(
        event.error === 'not-allowed'
          ? 'Microphone permission denied.'
          : 'Voice recognition failed. Please try again.',
      )
      shouldListenRef.current = false
      setIsListening(false)
    }

    recognition.onend = () => {
      if (shouldListenRef.current) {
        try {
          recognition.start()
        } catch {
          shouldListenRef.current = false
          setIsListening(false)
        }
        return
      }

      setIsListening(false)
      interimTranscriptRef.current = ''
      setInterimTranscript('')
    }

    recognitionRef.current = recognition

    return () => {
      shouldListenRef.current = false
      recognition.abort()
      recognitionRef.current = null
    }
  }, [language])

  const startRecording = useCallback(() => {
    if (!recognitionRef.current) {
      setError('Voice recognition is not supported in this browser.')
      return
    }

    if (isListening) {
      return
    }

    setError(null)
    resetTranscript()

    try {
      shouldListenRef.current = true
      recognitionRef.current.lang = VOICE_LANGUAGE_CODES[language]
      recognitionRef.current.start()
      setIsListening(true)
    } catch {
      setError('Microphone is already in use or unavailable.')
      shouldListenRef.current = false
      setIsListening(false)
    }
  }, [isListening, language, resetTranscript])

  const stopRecording = useCallback((): string => {
    shouldListenRef.current = false
    recognitionRef.current?.stop()

    const pendingInterim = interimTranscriptRef.current

    if (pendingInterim) {
      finalTranscriptRef.current += pendingInterim
      setTranscript(finalTranscriptRef.current)
      interimTranscriptRef.current = ''
      setInterimTranscript('')
    }

    setIsListening(false)
    return finalTranscriptRef.current.trim()
  }, [])

  const liveTranscript = `${transcript}${interimTranscript}`

  return {
    language,
    setLanguage,
    isListening,
    isSupported,
    error,
    transcript,
    interimTranscript,
    liveTranscript,
    startRecording,
    stopRecording,
    resetTranscript,
  }
}
