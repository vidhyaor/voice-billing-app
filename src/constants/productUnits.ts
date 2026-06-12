export const PRODUCT_UNITS = [
  'PIECE',
  'KG',
  'GRAM',
  'LITER',
  'ML',
  'BOX',
  'PACK',
  'DOZEN',
  'METER',
  'BAG',
] as const

export type ProductUnit = (typeof PRODUCT_UNITS)[number]
