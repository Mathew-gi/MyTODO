interface Props {
  leftCount: number;
  onClear: () => void;
  filter: "all" | "active" | "done";
  setFilter: (f: "all" | "active" | "done") => void;
}

export default function Toolbar({
  leftCount,
  onClear,
  filter,
  setFilter,
}: Props) {
  return (
    <div className="bg-gray-900 border-2 border-gray-700 p-4 sm:p-6 flex flex-col sm:justify-between gap-4">
      <div className="text-lg">
        Осталось: <span className="text-green-400">{leftCount}</span>
      </div>

      <div className="w-full flex flex-col sm:flex-row justify-between gap-4">
        <div className="w-full sm:w-11/20 flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 uppercase text-sm font-semibold cursor-pointer ${
              filter === "all"
                ? "text-green-400 border-b-2 border-green-400"
                : "text-gray-300"
            }`}
          >
            Все
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 uppercase text-sm font-semibold cursor-pointer ${
              filter === "active"
                ? "text-green-400 border-b-2 border-green-400"
                : "text-gray-300"
            }`}
          >
            Активные
          </button>
          <button
            onClick={() => setFilter("done")}
            className={`px-3 py-1 uppercase text-sm font-semibold cursor-pointer ${
              filter === "done"
                ? "text-green-400 border-b-2 border-green-400"
                : "text-gray-300"
            }`}
          >
            Выполненные
          </button>
        </div>
        <button
          onClick={onClear}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 font-semibold uppercase tracking-wider cursor-pointer transition-colors w-full sm:w-7/20"
        >
          Очистить выполненные
        </button>
      </div>
    </div>
  );
}
