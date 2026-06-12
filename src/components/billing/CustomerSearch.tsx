import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui'
import { useCustomerList } from '@/hooks/useCustomerManagement'
import type { Customer } from '@/types'
import { cn } from '@/utils/cn'

interface CustomerSearchProps {
  selectedCustomer: Customer | null
  onSelect: (customer: Customer) => void
  onClear: () => void
}

export function CustomerSearch({
  selectedCustomer,
  onSelect,
  onClear,
}: CustomerSearchProps) {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const { data, isLoading } = useCustomerList({
    name: debouncedQuery || undefined,
    limit: 8,
  })

  const customers = data?.data ?? []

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

  if (selectedCustomer) {
    return (
      <div className="flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-indigo-900">
            {selectedCustomer.name}
          </p>
          <p className="text-xs text-indigo-600">{selectedCustomer.phone}</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-indigo-700 hover:text-indigo-900"
        >
          Change
        </button>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <Input
        label="Customer Search"
        placeholder="Search customer by name..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
      />

      {isOpen && (query.length > 0 || customers.length > 0) && (
        <ul className="absolute z-20 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
          {isLoading ? (
            <li className="px-4 py-3 text-sm text-slate-500">Searching...</li>
          ) : customers.length === 0 ? (
            <li className="px-4 py-3 text-sm text-slate-500">
              No customers found
            </li>
          ) : (
            customers.map((customer) => (
              <li key={customer.id}>
                <button
                  type="button"
                  className={cn(
                    'w-full px-4 py-2.5 text-left text-sm hover:bg-indigo-50',
                  )}
                  onClick={() => {
                    onSelect(customer)
                    setQuery('')
                    setIsOpen(false)
                  }}
                >
                  <p className="font-medium text-slate-900">{customer.name}</p>
                  <p className="text-xs text-slate-500">{customer.phone}</p>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}
