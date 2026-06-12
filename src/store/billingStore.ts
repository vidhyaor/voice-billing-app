import { create } from 'zustand'
import type { BillItem, Customer, PaymentType, Product } from '@/types'
import {
  calculateBillTotals,
  calculateItemAmount,
  parseProductPrice,
} from '@/utils/billing'

interface BillingState {
  customer: Customer | null
  items: BillItem[]
  discount: number
  taxRate: number
  paymentType: PaymentType
  invoiceNumber: string | null
  savedInvoiceId: string | null
  setCustomer: (customer: Customer | null) => void
  addProduct: (product: Product, quantity?: number) => void
  updateQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  setDiscount: (discount: number) => void
  setTaxRate: (taxRate: number) => void
  setPaymentType: (paymentType: PaymentType) => void
  setSavedInvoice: (invoiceNumber: string, invoiceId: string) => void
  clearBill: () => void
}

function createBillItem(product: Product, quantity = 1): BillItem {
  const price = parseProductPrice(product.price)

  return {
    id: crypto.randomUUID(),
    productId: product.id,
    productCode: product.productCode,
    name: product.name,
    unit: product.unit,
    price,
    quantity,
    amount: calculateItemAmount(price, quantity),
  }
}

export const useBillingStore = create<BillingState>((set, get) => ({
  customer: null,
  items: [],
  discount: 0,
  taxRate: 18,
  paymentType: 'CASH',
  invoiceNumber: null,
  savedInvoiceId: null,

  setCustomer: (customer) => set({ customer }),

  addProduct: (product, quantity = 1) => {
    const addQuantity = Math.max(1, Math.floor(quantity) || 1)
    const existing = get().items.find((item) => item.productId === product.id)

    if (existing) {
      get().updateQuantity(existing.id, existing.quantity + addQuantity)
      return
    }

    set((state) => ({
      items: [...state.items, createBillItem(product, addQuantity)],
    }))
  },

  updateQuantity: (itemId, quantity) => {
    const safeQuantity = Math.max(1, Math.floor(quantity) || 1)

    set((state) => ({
      items: state.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              quantity: safeQuantity,
              amount: calculateItemAmount(item.price, safeQuantity),
            }
          : item,
      ),
    }))
  },

  removeItem: (itemId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    }))
  },

  setDiscount: (discount) => {
    set({ discount: Math.max(0, discount) })
  },

  setTaxRate: (taxRate) => {
    set({ taxRate: Math.max(0, taxRate) })
  },

  setPaymentType: (paymentType) => {
    set({ paymentType })
  },

  setSavedInvoice: (invoiceNumber, invoiceId) => {
    set({ invoiceNumber, savedInvoiceId: invoiceId })
  },

  clearBill: () => {
    set({
      customer: null,
      items: [],
      discount: 0,
      taxRate: 18,
      paymentType: 'CASH',
      invoiceNumber: null,
      savedInvoiceId: null,
    })
  },
}))

export function useBillTotals() {
  const items = useBillingStore((state) => state.items)
  const discount = useBillingStore((state) => state.discount)
  const taxRate = useBillingStore((state) => state.taxRate)

  return calculateBillTotals(items, discount, taxRate)
}
