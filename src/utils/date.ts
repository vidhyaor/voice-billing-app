export function getTodayDateRange() {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const end = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999,
  )

  return {
    startDate: start.toISOString(),
    endDate: end.toISOString(),
  }
}

const dateTimeFormatter = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function formatDateTime(value: string): string {
  return dateTimeFormatter.format(new Date(value))
}

export function getDefaultReportDateRange() {
  const end = new Date()
  const start = new Date()
  start.setDate(start.getDate() - 30)

  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  }
}

export function toReportStartISO(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toISOString()
}

export function toReportEndISO(dateStr: string): string {
  return new Date(`${dateStr}T23:59:59.999`).toISOString()
}
