import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { voiceLearningService } from '@/services/voiceLearningService'
import type {
  PaginatedApiResponse,
  UpdateVoiceLearningInput,
  VoiceLearning,
  VoiceLearningListParams,
} from '@/types'

export const VOICE_LEARNINGS_KEY = ['voice-learnings'] as const

export function useVoiceLearningList(params: VoiceLearningListParams) {
  return useQuery({
    queryKey: [...VOICE_LEARNINGS_KEY, 'list', params],
    queryFn: () => voiceLearningService.list(params),
  })
}

export function useVoiceLearning(id: string | undefined) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: [...VOICE_LEARNINGS_KEY, 'detail', id],
    queryFn: async () => {
      const listQueries = queryClient.getQueriesData<
        PaginatedApiResponse<VoiceLearning>
      >({ queryKey: [...VOICE_LEARNINGS_KEY, 'list'] })

      for (const [, response] of listQueries) {
        const match = response?.data.find((item) => item.id === id)
        if (match) {
          return match
        }
      }

      let page = 1
      let totalPages = 1

      while (page <= totalPages) {
        const result = await voiceLearningService.list({ page, limit: 100 })
        totalPages = result.meta.totalPages
        const match = result.data.find((item) => item.id === id)
        if (match) {
          return match
        }
        page += 1
      }

      throw new Error('Voice learning mapping not found')
    },
    enabled: Boolean(id),
    retry: false,
  })
}

export function useUpdateVoiceLearning() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string
      input: UpdateVoiceLearningInput
    }) => voiceLearningService.update(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: VOICE_LEARNINGS_KEY })
    },
  })
}

export function useDeleteVoiceLearning() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => voiceLearningService.delete(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: VOICE_LEARNINGS_KEY })
    },
  })
}
