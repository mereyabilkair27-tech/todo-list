import { useMemo } from "react";
import TodoListItem from "./TodoListItem";

function TodoList({
  todoList = [],
  dataVersion,
  statusFilter = "all",
  onCompleteTodo,
  onUpdateTodo,
}) {
  const filteredTodoList = useMemo(() => {
    const todos = Array.isArray(todoList) ? todoList : [];

    if (statusFilter === "active") {
      return todos.filter((todo) => !todo.isCompleted);
    }

    if (statusFilter === "completed") {
      return todos.filter((todo) => todo.isCompleted);
    }

    return todos;
  }, [todoList, dataVersion, statusFilter]);

  return (
    <ul>
            
      {filteredTodoList.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onCompleteTodo={onCompleteTodo}
          onUpdateTodo={onUpdateTodo}
        />
      ))}
            {filteredTodoList.length === 0 && <li>No todos found.</li>}
          
    </ul>
  );
}

export default TodoList;
