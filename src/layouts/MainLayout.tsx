import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks'
import { ROUTES } from '@/routes/paths'
import { APP_NAME } from '@/utils/constants'
import { cn } from '@/utils/cn'

interface NavItem {
  to: string
  label: string
  matchPaths?: string[]
}

interface NavGroup {
  label: string
  matchPaths: string[]
  children: NavItem[]
}

const topLevelLinks: NavItem[] = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard' },
  { to: ROUTES.CUSTOMERS, label: 'Customers', matchPaths: ['/customers'] },
  { to: ROUTES.BILLING, label: 'Billing' },
  { to: ROUTES.INVOICES, label: 'Invoices', matchPaths: ['/invoices'] },
  { to: ROUTES.PAYMENTS, label: 'Payments', matchPaths: ['/payments'] },
  {
    to: ROUTES.VOICE_LEARNING,
    label: 'Voice Learning',
    matchPaths: ['/voice-learning'],
  },
  {
    to: ROUTES.REPORTS_SALES,
    label: 'Reports',
    matchPaths: ['/reports'],
  },
  { to: ROUTES.SETTINGS, label: 'Settings' },
]

const productsGroup: NavGroup = {
  label: 'Products',
  matchPaths: ['/products', '/categories', '/product-aliases'],
  children: [
    { to: ROUTES.PRODUCTS, label: 'Products', matchPaths: ['/products'] },
    { to: ROUTES.CATEGORIES, label: 'Categories', matchPaths: ['/categories'] },
    {
      to: ROUTES.PRODUCT_ALIASES,
      label: 'Aliases',
      matchPaths: ['/product-aliases'],
    },
  ],
}

function isPathActive(pathname: string, paths: string[]): boolean {
  return paths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  )
}

function NavItemLink({
  to,
  label,
  matchPaths,
  nested,
}: NavItem & { nested?: boolean }) {
  const location = useLocation()
  const paths = matchPaths ?? [to]
  const active = isPathActive(location.pathname, paths)

  return (
    <NavLink
      to={to}
      className={cn(
        'block rounded-lg py-2 text-sm font-medium transition-colors',
        nested ? 'px-3 pl-9' : 'px-3',
        active
          ? 'bg-indigo-50 text-indigo-700'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
      )}
    >
      {label}
    </NavLink>
  )
}

export function MainLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [productsExpanded, setProductsExpanded] = useState(false)
  const productsGroupActive = isPathActive(
    location.pathname,
    productsGroup.matchPaths,
  )
  const productsOpen = productsExpanded || productsGroupActive

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="flex w-64 flex-col border-r border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <p className="text-lg font-semibold text-indigo-600">{APP_NAME}</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <NavItemLink
            to={topLevelLinks[0].to}
            label={topLevelLinks[0].label}
          />

          <div>
            <button
              type="button"
              onClick={() => setProductsExpanded((open) => !open)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                productsGroupActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              )}
            >
              <span>{productsGroup.label}</span>
              <svg
                className={cn(
                  'h-4 w-4 transition-transform',
                  productsOpen && 'rotate-180',
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>
            {productsOpen && (
              <div className="mt-1 space-y-0.5">
                {productsGroup.children.map((child) => (
                  <NavItemLink key={child.to} {...child} nested />
                ))}
              </div>
            )}
          </div>

          {topLevelLinks.slice(1).map((link) => (
            <NavItemLink key={link.to} {...link} />
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <p className="truncate text-sm font-medium text-slate-900">
            {user?.name}
          </p>
          <p className="truncate text-xs text-slate-500">{user?.email}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3 w-full"
            onClick={() => void logout()}
          >
            Sign out
          </Button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white px-8 py-4">
          <h1 className="text-lg font-semibold text-slate-900">
            Voice Billing
          </h1>
        </header>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
