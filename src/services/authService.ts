import apiClient from './apiClient'
import type {
  ApiSuccessResponse,
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '@/types'

const AUTH_BASE = '/auth'

export const authService = {
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { data } = await apiClient.post<ApiSuccessResponse<AuthResponse>>(
      `${AUTH_BASE}/register`,
      {
        name: credentials.name.trim(),
        email: credentials.email.trim(),
        password: credentials.password,
      },
    )

    return data.data
  },

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await apiClient.post<ApiSuccessResponse<AuthResponse>>(
      `${AUTH_BASE}/login`,
      {
        email: credentials.email.trim(),
        password: credentials.password,
      },
    )

    return data.data
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await apiClient.get<ApiSuccessResponse<User>>(
      `${AUTH_BASE}/me`,
    )
    return data.data
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post(`${AUTH_BASE}/logout`, { refreshToken })
  },
}
