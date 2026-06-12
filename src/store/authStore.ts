import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authService } from '@/services/authService'
import { STORAGE_KEYS } from '@/utils/constants'
import {
  removeStorageItem,
  setStorageString,
} from '@/utils/storage'
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '@/types'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  expiresIn: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (credentials: LoginCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
  setUser: (user: User | null) => void
}

async function completeAuth(
  set: (partial: Partial<AuthState>) => void,
  request: () => Promise<AuthResponse>,
): Promise<void> {
  set({ isLoading: true, error: null })

  try {
    const { user, accessToken, refreshToken, expiresIn } = await request()

    syncTokensToStorage(accessToken, refreshToken)

    set({
      user,
      accessToken,
      refreshToken,
      expiresIn,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    })
  } catch (error) {
    const message =
      typeof error === 'object' &&
      error !== null &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message
        : 'Authentication failed'

    set({
      isLoading: false,
      error: message,
      isAuthenticated: false,
    })

    throw error
  }
}

function syncTokensToStorage(
  accessToken: string | null,
  refreshToken: string | null,
): void {
  if (accessToken) {
    setStorageString(STORAGE_KEYS.ACCESS_TOKEN, accessToken)
  } else {
    removeStorageItem(STORAGE_KEYS.ACCESS_TOKEN)
  }

  if (refreshToken) {
    setStorageString(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
  } else {
    removeStorageItem(STORAGE_KEYS.REFRESH_TOKEN)
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      expiresIn: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        await completeAuth(set, () => authService.login(credentials))
      },

      register: async (credentials) => {
        await completeAuth(set, () => authService.register(credentials))
      },

      logout: async () => {
        const refreshToken = get().refreshToken

        try {
          if (refreshToken) {
            await authService.logout(refreshToken)
          }
        } catch {
          // Clear local session even if logout API fails
        } finally {
          syncTokensToStorage(null, null)
          removeStorageItem(STORAGE_KEYS.USER)

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            expiresIn: null,
            isAuthenticated: false,
            error: null,
          })
        }
      },

      clearError: () => set({ error: null }),

      setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
    }),
    {
      name: STORAGE_KEYS.USER,
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresIn: state.expiresIn,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Failed to restore auth session:', error)
          localStorage.removeItem(STORAGE_KEYS.USER)
          return
        }

        if (state?.accessToken) {
          setStorageString(STORAGE_KEYS.ACCESS_TOKEN, state.accessToken)
        }
        if (state?.refreshToken) {
          setStorageString(STORAGE_KEYS.REFRESH_TOKEN, state.refreshToken)
        }
      },
    },
  ),
)
