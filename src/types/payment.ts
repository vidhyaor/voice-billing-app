export interface PaymentCustomer {
  id: string
  name: string
  phone: string
}

export interface Payment {
  id: string
  customerId: string
  customer: PaymentCustomer
  amount: string
  paymentDate: string
  notes: string | null
  outstandingBalanceAfter?: string
}

export interface PaymentListParams {
  page?: number
  limit?: number
  customerId?: string
}

export interface CreatePaymentInput {
  customerId: string
  amount: number
  paymentDate?: string
  notes?: string | null
}
