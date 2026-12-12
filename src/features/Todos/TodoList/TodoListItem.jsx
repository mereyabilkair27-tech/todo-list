import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import { isValidTodoTitle } from "../../../utils/todoValidation";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);

  function handleCancel() {
    setWorkingTitle(todo.title);
    setIsEditing(false);
  }

  function handleEdit(event) {
    setWorkingTitle(event.target.value);
  }

  function handleUpdate(event) {
    event.preventDefault();

    if (!isValidTodoTitle(workingTitle)) return;

    onUpdateTodo({
      ...todo,
      title: workingTitle.trim(),
    });

    setIsEditing(false);
  }

  return (
    <li className={`todo-item ${todo.isCompleted ? "completed" : ""}`}>
            
      {isEditing ? (
        <form className="edit-todo-form" onSubmit={handleUpdate}>
                    
          <div className="edit-todo-field">
                        
            <TextInputWithLabel
              elementId={`editTodo${todo.id}`}
              labelText="Edit Todo"
              value={workingTitle}
              onChange={handleEdit}
            />
                      
          </div>
                    
          <button
            type="button"
            className="secondary-button"
            onClick={handleCancel}
          >
            Cancel           
          </button>
                    
          <button type="submit" disabled={!isValidTodoTitle(workingTitle)}>
            Save           
          </button>
        </form>
      ) : (
        <>
           
          <div className="todo-item-content">
                 
            <label className="todo-checkbox-label">
                    
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => onCompleteTodo(todo.id)}
              />
              <span className="todo-title">{todo.title}</span>
            </label>
                 
          </div>
                    
          <div className="todo-actions">
            {!todo.isCompleted && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => setIsEditing(true)}
              >
                Edit               
              </button>
            )}
                        
            <button
              type="button"
              className="secondary-button"
              onClick={() => onDeleteTodo(todo.id)}
            >
               Delete             
            </button>
                 
          </div>
           
        </>
      )}
    </li>
  );
}

export default TodoListItem;
