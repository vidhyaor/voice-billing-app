import type { BillItem } from '@/types'
import { formatCurrency } from '@/utils/billing'

interface BillItemsPanelProps {
  items: BillItem[]
  onQuantityChange: (itemId: string, quantity: number) => void
  onRemoveItem: (itemId: string) => void
}

export function BillItemsPanel({
  items,
  onQuantityChange,
  onRemoveItem,
}: BillItemsPanelProps) {
  if (items.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 text-center">
        <p className="text-sm font-medium text-slate-700">No items in invoice</p>
        <p className="mt-1 text-xs text-slate-500">
          Search products or use voice search to add items
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-slate-600">
              Product
            </th>
            <th className="px-4 py-3 text-center font-medium text-slate-600">
              Quantity
            </th>
            <th className="px-4 py-3 text-right font-medium text-slate-600">
              Price
            </th>
            <th className="px-4 py-3 text-right font-medium text-slate-600">
              Amount
            </th>
            <th className="px-4 py-3 text-center font-medium text-slate-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/80">
              <td className="px-4 py-3">
                <p className="font-medium text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.productCode} · {item.unit}
                </p>
              </td>
              <td className="px-4 py-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    onQuantityChange(item.id, Number(event.target.value))
                  }
                  className="w-20 rounded-md border border-slate-300 px-2 py-1 text-center text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </td>
              <td className="px-4 py-3 text-right text-slate-700">
                {formatCurrency(item.price)}
              </td>
              <td className="px-4 py-3 text-right font-medium text-slate-900">
                {formatCurrency(item.amount)}
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  className="rounded-md px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
