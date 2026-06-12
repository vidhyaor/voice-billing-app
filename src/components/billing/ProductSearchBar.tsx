import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui'
import { useProducts } from '@/hooks/useProducts'
import type { Product } from '@/types'
import { formatCurrency, parseProductPrice } from '@/utils/billing'
import { cn } from '@/utils/cn'

interface ProductSearchBarProps {
  onAddProduct: (product: Product) => void
}

export function ProductSearchBar({ onAddProduct }: ProductSearchBarProps) {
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

  return (
    <div ref={containerRef} className="relative">
      <Input
        label="Product Search"
        placeholder="Search products to add..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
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
                    'flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-indigo-50',
                  )}
                  onClick={() => {
                    onAddProduct(product)
                    setQuery('')
                    setIsOpen(false)
                  }}
                >
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-500">
                      {product.productCode}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-indigo-600">
                    {formatCurrency(parseProductPrice(product.price))}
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
