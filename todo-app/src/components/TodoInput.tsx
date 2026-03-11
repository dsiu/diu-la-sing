import { useState, type KeyboardEvent } from "react"
import type { Priority } from "@/types/todo"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const priorities: Priority[] = ["low", "medium", "high"]

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("")
  const [priority, setPriority] = useState<Priority>("medium")

  const handleAdd = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, priority)
    setText("")
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd()
  }

  const priorityColors: Record<Priority, string> = {
    low: "bg-green-100 text-green-800 border-green-300",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-300",
    high: "bg-red-100 text-red-800 border-red-300",
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task..."
          className="flex-1"
        />
        <Button onClick={handleAdd} disabled={!text.trim()}>
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Priority:</span>
        {priorities.map((p) => (
          <button
            key={p}
            onClick={() => setPriority(p)}
            className={`px-3 py-1 rounded-full border text-xs font-medium capitalize transition-all ${
              priorityColors[p]
            } ${priority === p ? "ring-2 ring-offset-1 ring-current" : "opacity-60 hover:opacity-100"}`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}
