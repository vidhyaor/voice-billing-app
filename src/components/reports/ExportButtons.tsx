import { Button } from '@/components/ui'
import { downloadCsv, downloadExcel } from '@/utils/export'

interface ExportButtonsProps {
  filename: string
  sheetName: string
  headers: string[]
  rows: string[][]
  disabled?: boolean
}

export function ExportButtons({
  filename,
  sheetName,
  headers,
  rows,
  disabled,
}: ExportButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || rows.length === 0}
        onClick={() => downloadCsv(filename, headers, rows)}
      >
        Export CSV
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || rows.length === 0}
        onClick={() => downloadExcel(filename, sheetName, headers, rows)}
      >
        Export Excel
      </Button>
    </div>
  )
}
