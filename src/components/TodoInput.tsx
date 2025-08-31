import { useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
  };

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row items-stretch gap-3">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Новая задача..."
        className="flex-1 bg-gray-800 border-2 border-gray-600 px-3 py-2 focus:outline-none focus:border-green-400 uppercase tracking-wide"
      />
      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 px-4 py-2 font-semibold uppercase tracking-wide cursor-pointer transition-colors"
      >
        Добавить
      </button>
    </form>
  );
}
