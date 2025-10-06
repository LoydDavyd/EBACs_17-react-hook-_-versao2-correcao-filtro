import { useTodo } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const { dispatch } = useTodo();

  const toggleTodo = () => {
    dispatch({ type: "TOGGLE_TODO", payload: todo.id });
  };

  const removeTodo = () => {
    dispatch({ type: "REMOVE_TODO", payload: todo.id });
  };

  return (
    <li className="flex justify-between items-center mb-2 border-b pb-2">
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTodo}
          className={`px-2 py-1 rounded ${
            todo.completed
              ? "bg-green-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {todo.completed ? "✅" : "☐"}
        </button>

        <span
          className={`${
            todo.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button onClick={removeTodo} className="text-red-500 font-bold">
        Remover
      </button>
    </li>
  );
};

export default TodoItem;

