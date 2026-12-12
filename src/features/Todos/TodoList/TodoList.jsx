import { useMemo } from "react";
import TodoListItem from "./TodoListItem";

function TodoList({
  todoList = [],
  dataVersion,
  statusFilter = "all",
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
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
    <ul className="todo-list">
            
      {filteredTodoList.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onCompleteTodo={onCompleteTodo}
          onUpdateTodo={onUpdateTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
            
      {filteredTodoList.length === 0 && (
        <li className="empty-state">No todos found.</li>
      )}
          
    </ul>
  );
}

export default TodoList;
