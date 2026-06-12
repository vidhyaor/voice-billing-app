export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  BILLING: '/billing',
  INVOICES: '/invoices',
  INVOICE_DETAIL: '/invoices/:id',
  PAYMENTS: '/payments',
  PAYMENT_CREATE: '/payments/create',
  REPORTS: '/reports',
  REPORTS_SALES: '/reports/sales',
  REPORTS_CUSTOMERS: '/reports/customers',
  REPORTS_PRODUCTS: '/reports/products',
  CATEGORIES: '/categories',
  CATEGORY_CREATE: '/categories/create',
  CATEGORY_EDIT: '/categories/:id/edit',
  PRODUCTS: '/products',
  PRODUCT_CREATE: '/products/create',
  PRODUCT_DETAIL: '/products/:id',
  PRODUCT_EDIT: '/products/:id/edit',
  PRODUCT_ALIASES: '/product-aliases',
  PRODUCT_ALIAS_CREATE: '/product-aliases/create',
  PRODUCT_ALIAS_EDIT: '/product-aliases/:id/edit',
  VOICE_LEARNING: '/voice-learning',
  VOICE_LEARNING_EDIT: '/voice-learning/:id/edit',
  CUSTOMERS: '/customers',
  CUSTOMER_CREATE: '/customers/create',
  CUSTOMER_DETAIL: '/customers/:id',
  SETTINGS: '/settings',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

export function categoryEditPath(id: string): string {
  return `/categories/${id}/edit`
}

export function productDetailPath(id: string): string {
  return `/products/${id}`
}

export function productEditPath(id: string): string {
  return `/products/${id}/edit`
}

export function customerDetailPath(id: string): string {
  return `/customers/${id}`
}

export function productAliasEditPath(id: string): string {
  return `/product-aliases/${id}/edit`
}

export function voiceLearningEditPath(id: string): string {
  return `/voice-learning/${id}/edit`
}

export function invoiceDetailPath(id: string): string {
  return `/invoices/${id}`
}
