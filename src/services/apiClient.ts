import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'
import { API_BASE_URL, STORAGE_KEYS } from '@/utils/constants'
import { getStorageString, removeStorageItem } from '@/utils/storage'
import type { ApiError, ApiErrorResponse } from '@/types'

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 30_000,
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getStorageString(STORAGE_KEYS.ACCESS_TOKEN)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401) {
      removeStorageItem(STORAGE_KEYS.ACCESS_TOKEN)
      removeStorageItem(STORAGE_KEYS.REFRESH_TOKEN)
      removeStorageItem(STORAGE_KEYS.USER)

      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }

    const responseData = error.response?.data

    const apiError: ApiError = {
      message:
        responseData?.error?.message ??
        error.message ??
        'An unexpected error occurred',
      statusCode: error.response?.status ?? 500,
      code: responseData?.error?.code,
      details: responseData?.error?.details,
    }

    return Promise.reject(apiError)
  },
)

export default apiClient
