import { Card } from '@/components/ui'
import { cn } from '@/utils/cn'

interface StatCardProps {
  title: string
  value: string
  description?: string
  accent?: 'indigo' | 'emerald' | 'amber' | 'sky' | 'violet'
}

const accentStyles = {
  indigo: 'text-indigo-600 bg-indigo-50',
  emerald: 'text-emerald-600 bg-emerald-50',
  amber: 'text-amber-600 bg-amber-50',
  sky: 'text-sky-600 bg-sky-50',
  violet: 'text-violet-600 bg-violet-50',
}

export function StatCard({
  title,
  value,
  description,
  accent = 'indigo',
}: StatCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <div
        className={cn(
          'absolute right-4 top-4 h-10 w-10 rounded-full opacity-80',
          accentStyles[accent],
        )}
      />
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      {description && (
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      )}
    </Card>
  )
}
