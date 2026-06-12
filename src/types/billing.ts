export interface BillItem {
  id: string
  productId: string
  productCode: string
  name: string
  unit: string
  price: number
  quantity: number
  amount: number
}

export interface BillTotals {
  subtotal: number
  discount: number
  tax: number
  total: number
}
