import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface ReportBarChartProps {
  data: { name: string; value: number }[]
  valueFormatter?: (value: number) => string
  color?: string
}

export function ReportBarChart({
  data,
  valueFormatter = (value) => value.toLocaleString('en-IN'),
  color = '#4f46e5',
}: ReportBarChartProps) {
  if (data.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-slate-500">
        No chart data for the selected period.
      </p>
    )
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#64748b' }}
            interval={0}
            angle={data.length > 4 ? -20 : 0}
            textAnchor={data.length > 4 ? 'end' : 'middle'}
            height={data.length > 4 ? 60 : 30}
          />
          <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
          <Tooltip
            formatter={(value) =>
              valueFormatter(Number(value ?? 0))
            }
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
            }}
          />
          <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
