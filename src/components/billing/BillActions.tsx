import { Button } from '@/components/ui'

interface BillActionsProps {
  canSave: boolean
  isSaving: boolean
  onSave: () => void
  onPrint: () => void
  onClear: () => void
}

export function BillActions({
  canSave,
  isSaving,
  onSave,
  onPrint,
  onClear,
}: BillActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        type="button"
        onClick={onSave}
        disabled={!canSave}
        isLoading={isSaving}
      >
        Save Invoice
      </Button>
      <Button type="button" variant="outline" onClick={onPrint} disabled={!canSave}>
        Print Invoice
      </Button>
      <Button type="button" variant="ghost" onClick={onClear}>
        Clear Invoice
      </Button>
    </div>
  )
}
