import { useTodo } from "../context/TodoContext";
import { useInput } from "../hooks/useInput";

const TodoForm = () => {
  const { dispatch } = useTodo();
  const task = useInput("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.value.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: { id: Date.now(), text: task.value, completed: false },
    });

    task.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={task.value}
        onChange={task.onChange}
        placeholder="Digite uma tarefa..."
        className="border p-2 rounded w-full"
      />
      <button
        type="submit"
        disabled={!task.value.trim()}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        Adicionar
      </button>
    </form>
  );
};

export default TodoForm;
