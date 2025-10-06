import { useTodo } from "../context/TodoContext";

const Filters = () => {
  const { filter, setFilter } = useTodo();

  return (
    <div className="flex gap-4 my-4">
      <button
        onClick={() => setFilter("all")}
        className={filter === "all" ? "font-bold" : ""}
      >
        Todas
      </button>
      <button
        onClick={() => setFilter("completed")}
        className={filter === "completed" ? "font-bold" : ""}
      >
        Concluídas
      </button>
      <button
        onClick={() => setFilter("pending")}
        className={filter === "pending" ? "font-bold" : ""}
      >
        Pendentes
      </button>
    </div>
  );
};

export default Filters;
