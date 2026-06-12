export interface VoiceLearningProduct {
  id: string
  productCode: string
  name: string
}

export interface VoiceLearning {
  id: string
  phrase: string
  usageCount: number
  lastUsedAt: string | null
  productId: string
  product: VoiceLearningProduct
}

export type VoiceLearningSortField = 'phrase' | 'usageCount' | 'lastUsedAt'

export interface VoiceLearningListParams {
  page?: number
  limit?: number
  productId?: string
  q?: string
  sortBy?: VoiceLearningSortField
  sortOrder?: 'asc' | 'desc'
}

export interface UpdateVoiceLearningInput {
  phrase?: string
  productId?: string
}
