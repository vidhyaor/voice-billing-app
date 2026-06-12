import { useSyncExternalStore } from 'react'
import { useAuthStore } from '@/store/authStore'

export function useAuthHydration() {
  return useSyncExternalStore(
    useAuthStore.persist.onFinishHydration,
    () => useAuthStore.persist.hasHydrated(),
    () => false,
  )
}
