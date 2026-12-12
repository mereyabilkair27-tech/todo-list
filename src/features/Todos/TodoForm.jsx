import { useState } from "react";
import { isValidTodoTitle } from "../../utils/todoValidation";

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!isValidTodoTitle(trimmedTitle)) {
      setError("Please enter a valid task.");
      return;
    }

    onAddTodo(trimmedTitle);
    setTitle("");
    setError("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form-field">
        <input
          type="text"
          value={title}
          maxLength={100}
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
          placeholder="Add a new task..."
          aria-label="New task"
        />

        {error && <p className="message-error">{error}</p>}
      </div>

      <button type="submit">+ Add task</button>
    </form>
  );
}

export default TodoForm;
