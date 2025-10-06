import { useMemo } from "react";
import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { state, filter } = useTodo();

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "completed":
        return state.todos.filter((todo) => todo.completed);
      case "pending":
        return state.todos.filter((todo) => !todo.completed);
      default:
        return state.todos;
    }
  }, [state.todos, filter]); // <-- dependências ajustadas

  if (filteredTodos.length === 0) return <p>Nenhuma tarefa encontrada.</p>;

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default TodoList;
