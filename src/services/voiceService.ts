import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  VoiceProcessRequest,
  VoiceProcessResult,
} from '@/types'

const VOICE_BASE = '/voice'

export const voiceService = {
  /** POST /api/v1/voice/process */
  async processVoice(
    payload: VoiceProcessRequest,
  ): Promise<VoiceProcessResult> {
    const { data } = await apiClient.post<
      ApiSuccessResponse<VoiceProcessResult>
    >(`${VOICE_BASE}/process`, {
      text: payload.text.trim(),
      limit: payload.limit ?? 5,
    })

    return data.data
  },
}
