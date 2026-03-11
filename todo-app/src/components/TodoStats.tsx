import { Button } from "@/components/ui/button"

interface TodoStatsProps {
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

export function TodoStats({ activeCount, completedCount, onClearCompleted }: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between text-sm text-muted-foreground pt-1">
      <span>
        {activeCount} {activeCount === 1 ? "item" : "items"} left
      </span>
      {completedCount > 0 && (
        <Button variant="ghost" size="sm" onClick={onClearCompleted} className="h-auto py-1 px-2 text-xs">
          Clear completed ({completedCount})
        </Button>
      )}
    </div>
  )
}
