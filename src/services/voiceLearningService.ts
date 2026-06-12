import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  PaginatedApiResponse,
  UpdateVoiceLearningInput,
  VoiceLearning,
  VoiceLearningListParams,
} from '@/types'

const VOICE_LEARNINGS_BASE = '/voice-learnings'

export const voiceLearningService = {
  async list(
    params?: VoiceLearningListParams,
  ): Promise<PaginatedApiResponse<VoiceLearning>> {
    const { data } = await apiClient.get<PaginatedApiResponse<VoiceLearning>>(
      VOICE_LEARNINGS_BASE,
      { params },
    )
    return data
  },

  async update(
    id: string,
    input: UpdateVoiceLearningInput,
  ): Promise<VoiceLearning> {
    const { data } = await apiClient.put<ApiSuccessResponse<VoiceLearning>>(
      `${VOICE_LEARNINGS_BASE}/${id}`,
      input,
    )
    return data.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`${VOICE_LEARNINGS_BASE}/${id}`)
  },
}
