import { useTodos } from "@/hooks/useTodos"
import { TodoInput } from "@/components/TodoInput"
import { TodoList } from "@/components/TodoList"
import { TodoStats } from "@/components/TodoStats"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import type { Filter } from "@/types/todo"

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
]

export default function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">To-Do</h1>
          <p className="text-sm text-muted-foreground">Stay on top of your tasks</p>
        </div>

        <TodoInput onAdd={addTodo} />

        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList className="w-full">
            {filters.map((f) => (
              <TabsTrigger key={f.value} value={f.value} className="flex-1">
                {f.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {filters.map((f) => (
            <TabsContent key={f.value} value={f.value}>
              <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
            </TabsContent>
          ))}
        </Tabs>

        <TodoStats
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
      </div>
    </div>
  )
}
