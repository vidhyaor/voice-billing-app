import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/routes/paths'
import { cn } from '@/utils/cn'

const links = [
  { to: ROUTES.REPORTS_SALES, label: 'Sales Report' },
  { to: ROUTES.REPORTS_CUSTOMERS, label: 'Customer Report' },
  { to: ROUTES.REPORTS_PRODUCTS, label: 'Product Report' },
]

export function ReportsNav() {
  return (
    <nav className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            cn(
              'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
            )
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}
