import { useEffect, useState } from "react";
import type { Todo } from "./types/todo.types";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Toolbar from "./components/TodoToolbar";

const STORAGE_KEY = "todos_v3";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: Todo[] = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setTodos(parsed);
        }
      }
    } catch (err) {
      console.error("Ошибка чтения из localStorage:", err);
      setTodos([]);
    }
  }, []);
  
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos]);
  

  const addTodo = (text: string) => {
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, done: false, created: Date.now() },
      ...prev,
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.done));
  };

  const active = todos.filter((t) => !t.done);
  const done = todos.filter((t) => t.done);

  const filteredTodos =
    filter === "all" ? todos : filter === "active" ? active : done;

  return (
    <div className="w-screen min-h-screen bg-gray-950 text-gray-100 font-orbitron overflow-y-hidden">
      <div className="max-w-3xl mx-auto py-6 px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-wider border-b-4 border-gray-700 pb-3">
          Todo
        </h1>

        <div className="mt-6 flex flex-col gap-6">
          <TodoInput onAdd={addTodo} />

          <Toolbar
            leftCount={active.length}
            onClear={clearCompleted}
            filter={filter}
            setFilter={setFilter}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>
      </div>
    </div>
  );
}
