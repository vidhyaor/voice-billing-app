/** Client-side speech recognition language (not sent to the API). */
export type VoiceLanguage = 'en' | 'ml'

export type VoiceMatchSource = 'name' | 'code' | 'alias' | 'learning'

export interface VoiceProcessRequest {
  text: string
  limit?: number
}

export interface VoiceMatch {
  productId: string
  productName: string
  score: number
  matchedText: string
  source: VoiceMatchSource
}

export interface VoiceProcessResult {
  originalText: string
  normalizedText: string
  quantity: number
  searchText: string
  matches: VoiceMatch[]
}
