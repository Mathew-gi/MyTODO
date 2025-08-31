import type { Todo } from "../types/todo.types";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="flex items-center justify-between bg-gray-800 border-2 border-gray-700 px-3 py-2">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
          className="accent-green-500 w-4 h-4 cursor-pointer"
        />
        <span className={todo.done ? "line-through text-gray-500" : ""}>
          {todo.text}
        </span>
      </label>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-500 hover:text-red-600 uppercase text-xs cursor-pointer transition-colors"
      >
        Удалить
      </button>
    </li>
  );
}
