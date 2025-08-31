import type { Todo } from "../types/todo.types";
import TodoItem from "./TodoItem";

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete }: Props) {
  return (
    <section className="bg-gray-900 border-2 border-gray-700 p-4 sm:p-6">
      {todos.length === 0 ? (
        <p className="text-gray-500 text-sm">Нет задач</p>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
