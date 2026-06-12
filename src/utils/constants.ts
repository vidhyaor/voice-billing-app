export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'Voice Billing UI'

/** development | production | local (from VITE_APP_ENV or Vite mode) */
export const APP_ENV =
  import.meta.env.VITE_APP_ENV ?? import.meta.env.MODE ?? 'development'

export const IS_PRODUCTION = import.meta.env.PROD

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'vb_access_token',
  REFRESH_TOKEN: 'vb_refresh_token',
  USER: 'vb_user',
} as const

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'
