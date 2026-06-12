import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui'
import { useProducts } from '@/hooks/useProducts'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'

export type ProductPickerSelection = Pick<
  Product,
  'id' | 'name' | 'productCode'
>

interface ProductPickerProps {
  label?: string
  selectedProduct: ProductPickerSelection | null
  onSelect: (product: Product) => void
  onClear?: () => void
  error?: string
  disabled?: boolean
}

export function ProductPicker({
  label = 'Product',
  selectedProduct,
  onSelect,
  onClear,
  error,
  disabled,
}: ProductPickerProps) {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { data, isLoading } = useProducts(debouncedQuery)
  const products = data?.data ?? []

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 300)
    return () => window.clearTimeout(timer)
  }, [query])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (selectedProduct) {
    return (
      <div>
        {label && (
          <p className="mb-1.5 block text-sm font-medium text-slate-700">
            {label}
          </p>
        )}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900">
              {selectedProduct.name}
            </p>
            <p className="text-xs text-slate-500">
              {selectedProduct.productCode}
            </p>
          </div>
          {onClear && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="shrink-0 text-xs font-medium text-indigo-600 hover:text-indigo-500"
            >
              Change
            </button>
          )}
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <Input
        label={label}
        placeholder="Search products by name or code..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        error={error}
        disabled={disabled}
      />

      {isOpen && query.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {isLoading ? (
            <li className="px-4 py-3 text-sm text-slate-500">Searching...</li>
          ) : products.length === 0 ? (
            <li className="px-4 py-3 text-sm text-slate-500">
              No products found
            </li>
          ) : (
            products.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  className={cn(
                    'flex w-full flex-col px-4 py-2.5 text-left text-sm hover:bg-indigo-50',
                  )}
                  onClick={() => {
                    onSelect(product)
                    setQuery('')
                    setIsOpen(false)
                  }}
                >
                  <span className="font-medium text-slate-900">
                    {product.name}
                  </span>
                  <span className="text-xs text-slate-500">
                    {product.productCode}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
