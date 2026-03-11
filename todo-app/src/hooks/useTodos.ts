import { useState, useCallback } from "react"
import type { Todo, Filter, Priority } from "@/types/todo"

const STORAGE_KEY = "todos"

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Todo[]) : []
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [filter, setFilter] = useState<Filter>("all")

  const update = useCallback((next: Todo[]) => {
    setTodos(next)
    saveTodos(next)
  }, [])

  const addTodo = useCallback(
    (text: string, priority: Priority = "medium") => {
      const todo: Todo = {
        id: crypto.randomUUID(),
        text: text.trim(),
        completed: false,
        priority,
        createdAt: new Date().toISOString(),
      }
      update([todo, ...todos])
    },
    [todos, update]
  )

  const toggleTodo = useCallback(
    (id: string) => {
      update(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
    },
    [todos, update]
  )

  const deleteTodo = useCallback(
    (id: string) => {
      update(todos.filter((t) => t.id !== id))
    },
    [todos, update]
  )

  const clearCompleted = useCallback(() => {
    update(todos.filter((t) => !t.completed))
  }, [todos, update])

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed
    if (filter === "completed") return t.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
  }
}
