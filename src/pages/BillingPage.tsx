import { useState } from 'react'
import {
  BillActions,
  BillItemsPanel,
  BillSummary,
  CustomerSearch,
  PrintableBill,
  ProductSearchBar,
} from '@/components/billing'
import { VoiceSearch } from '@/components/VoiceSearch'
import { Alert, Card, CardHeader } from '@/components/ui'
import { useCreateInvoice } from '@/hooks/useInvoices'
import { useBillingStore, useBillTotals } from '@/store/billingStore'
import type { ApiError } from '@/types'

export function BillingPage() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [statusVariant, setStatusVariant] = useState<'success' | 'error'>(
    'success',
  )

  const customer = useBillingStore((state) => state.customer)
  const items = useBillingStore((state) => state.items)
  const discount = useBillingStore((state) => state.discount)
  const taxRate = useBillingStore((state) => state.taxRate)
  const paymentType = useBillingStore((state) => state.paymentType)
  const invoiceNumber = useBillingStore((state) => state.invoiceNumber)

  const setCustomer = useBillingStore((state) => state.setCustomer)
  const addProduct = useBillingStore((state) => state.addProduct)
  const updateQuantity = useBillingStore((state) => state.updateQuantity)
  const removeItem = useBillingStore((state) => state.removeItem)
  const setDiscount = useBillingStore((state) => state.setDiscount)
  const setTaxRate = useBillingStore((state) => state.setTaxRate)
  const setPaymentType = useBillingStore((state) => state.setPaymentType)
  const setSavedInvoice = useBillingStore((state) => state.setSavedInvoice)
  const clearBill = useBillingStore((state) => state.clearBill)

  const totals = useBillTotals()
  const createInvoice = useCreateInvoice()

  const canSave = Boolean(customer) && items.length > 0

  function showStatus(message: string, variant: 'success' | 'error') {
    setStatusMessage(message)
    setStatusVariant(variant)
  }

  async function handleSaveInvoice() {
    if (!customer) {
      showStatus('Please select a customer before saving.', 'error')
      return
    }

    if (items.length === 0) {
      showStatus('Add at least one product to the invoice.', 'error')
      return
    }

    setStatusMessage(null)

    try {
      const invoice = await createInvoice.mutateAsync({
        customerId: customer.id,
        discount: totals.discount,
        tax: totals.tax,
        paymentType,
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.price,
        })),
      })

      setSavedInvoice(invoice.invoiceNumber, invoice.id)
      showStatus(
        `Invoice ${invoice.invoiceNumber} saved successfully.`,
        'success',
      )
    } catch (err) {
      const apiError = err as ApiError
      showStatus(apiError.message ?? 'Failed to save invoice.', 'error')
    }
  }

  function handlePrint() {
    if (!canSave) {
      return
    }

    window.print()
  }

  function handleClear() {
    clearBill()
    setStatusMessage(null)
  }

  return (
    <>
      <div className="space-y-6 print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Billing</h2>
          <p className="mt-1 text-slate-500">
            Select a customer, add products, and generate invoices.
          </p>
        </div>

        {statusMessage && (
          <Alert variant={statusVariant === 'success' ? 'success' : 'error'}>
            {statusMessage}
          </Alert>
        )}

        {invoiceNumber && (
          <p className="text-sm text-slate-600">
            Invoice:{' '}
            <span className="font-semibold text-slate-900">{invoiceNumber}</span>
          </p>
        )}

        <Card>
          <CardHeader
            title="Customer & Products"
            description="Search customer and add products to the bill"
          />
          <div className="space-y-4">
            <CustomerSearch
              selectedCustomer={customer}
              onSelect={setCustomer}
              onClear={() => setCustomer(null)}
            />

            <div className="grid gap-4 lg:grid-cols-2">
              <ProductSearchBar onAddProduct={addProduct} />
              <div>
                <p className="mb-1.5 block text-sm font-medium text-slate-700">
                  Voice Search
                </p>
                <VoiceSearch onProductSelect={addProduct} />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Bill Items"
            description="Update quantities or remove products"
          />
          <BillItemsPanel
            items={items}
            onQuantityChange={updateQuantity}
            onRemoveItem={removeItem}
          />
        </Card>

        <BillSummary
          totals={totals}
          taxRate={taxRate}
          discount={discount}
          paymentType={paymentType}
          onDiscountChange={setDiscount}
          onTaxRateChange={setTaxRate}
          onPaymentTypeChange={setPaymentType}
        />

        <BillActions
          canSave={canSave}
          isSaving={createInvoice.isPending}
          onSave={() => void handleSaveInvoice()}
          onPrint={handlePrint}
          onClear={handleClear}
        />
      </div>

      <div className="print-only">
        <PrintableBill
          invoiceNumber={invoiceNumber}
          customer={customer}
          items={items}
          totals={totals}
          taxRate={taxRate}
          paymentType={paymentType}
        />
      </div>
    </>
  )
}
