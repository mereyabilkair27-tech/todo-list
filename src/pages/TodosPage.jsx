import { useEffect, useReducer } from "react";
import { useSearchParams } from "react-router";

import TodoForm from "../features/Todos/TodoForm";
import TodoList from "../features/Todos/TodoList/TodoList";
import SortBy from "../shared/SortBy";
import FilterInput from "../shared/FilterInput";
import StatusFilter from "../components/StatusFilter";
import useDebounce from "../utils/useDebounce";
import { useAuth } from "../contexts/AuthContext";
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from "../reducers/todoReducer";

function TodosPage() {
  const { token } = useAuth();
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const [searchParams, setSearchParams] = useSearchParams();

  const statusFilter = searchParams.get("status") || "all";
  const page = Math.max(0, Number(searchParams.get("page") || 0));
  const limit = Math.max(1, Number(searchParams.get("limit") || 99));

  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  useEffect(() => {
    if (!token) return;

    let isActive = true;

    async function fetchTodos() {
      dispatch({
        type: TODO_ACTIONS.FETCH_START,
      });

      const paramsObject = {
        page,
        sortBy,
        sortDirection,
        limit,
      };

      if (debouncedFilterTerm) {
        paramsObject.find = debouncedFilterTerm;
      }

      const params = new URLSearchParams(paramsObject);

      try {
        const response = await fetch(`/api/tasks?${params}`, {
          method: "GET",
          credentials: "include",
          headers: {
            "X-CSRF-TOKEN": token,
          },
        });

        if (response.status === 401) {
          throw new Error("Unauthorized. Please log in again.");
        }

        if (!response.ok) {
          throw new Error("Could not load your todos.");
        }

        const data = await response.json();

        if (isActive) {
          dispatch({
            type: TODO_ACTIONS.FETCH_SUCCESS,
            payload: {
              todos: data.tasks || [],
            },
          });
        }
      } catch (error) {
        if (isActive) {
          const isFilterError =
            !!debouncedFilterTerm ||
            sortBy !== "createdAt" ||
            sortDirection !== "desc";

          dispatch({
            type: TODO_ACTIONS.FETCH_ERROR,
            payload: {
              message: isFilterError
                ? `Error filtering/sorting todos: ${error.message}`
                : `Error fetching todos: ${error.message}`,
              isFilterError,
            },
          });
        }
      }
    }

    fetchTodos();

    return () => {
      isActive = false;
    };
  }, [
    token,
    page,
    limit,
    sortBy,
    sortDirection,
    debouncedFilterTerm,
    dataVersion,
  ]);

  async function addTodo(todoTitle) {
    const temporaryTodo = {
      id: `temp-${Date.now()}`,
      title: todoTitle,
      isCompleted: false,
    };

    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      payload: {
        todo: temporaryTodo,
      },
    });

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        body: JSON.stringify({
          title: todoTitle,
          isCompleted: false,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not add the todo.");
      }

      const data = await response.json();
      const savedTodo = data.task || data;

      dispatch({
        type: TODO_ACTIONS.ADD_TODO_SUCCESS,
        payload: {
          temporaryId: temporaryTodo.id,
          savedTodo,
        },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.ADD_TODO_ERROR,
        payload: {
          temporaryId: temporaryTodo.id,
          message: error.message,
        },
      });
    }
  }

  async function completeTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);
    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START,
      payload: { id },
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        body: JSON.stringify({
          isCompleted: true,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not complete the todo.");
      }

      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS,
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
        payload: {
          originalTodo,
          message: error.message,
        },
      });
    }
  }

  async function updateTodo(editedTodo) {
    const originalTodo = todoList.find((todo) => todo.id === editedTodo.id);

    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START,
      payload: {
        editedTodo,
      },
    });

    try {
      const response = await fetch(`/api/tasks/${editedTodo.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": token,
        },
        body: JSON.stringify({
          title: editedTodo.title,
          isCompleted: editedTodo.isCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not update the todo.");
      }

      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR,
        payload: {
          originalTodo,
          message: error.message,
        },
      });
    }
  }

  async function deleteTodo(id) {
    const originalTodo = todoList.find((todo) => todo.id === id);
    if (!originalTodo) return;

    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_START,
    });

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "X-CSRF-TOKEN": token,
        },
      });

      if (!response.ok) {
        throw new Error("Could not delete the todo.");
      }

      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_SUCCESS,
        payload: { id },
      });
    } catch (error) {
      dispatch({
        type: TODO_ACTIONS.DELETE_TODO_ERROR,
        payload: {
          message: error.message,
        },
      });
    }
  }

  function handleSortByChange(newSortBy) {
    dispatch({
      type: TODO_ACTIONS.SET_SORT,
      payload: { sortBy: newSortBy },
    });
  }

  function handleSortDirectionChange(newDirection) {
    dispatch({
      type: TODO_ACTIONS.SET_SORT_DIRECTION,
      payload: { sortDirection: newDirection },
    });
  }

  function handleFilterChange(newTerm) {
    dispatch({
      type: TODO_ACTIONS.SET_FILTER,
      payload: { filterTerm: newTerm },
    });
  }

  function handleResetFilters() {
    dispatch({
      type: TODO_ACTIONS.RESET_FILTERS,
    });
  }

  function handlePageChange(newPage) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("page", String(newPage));

    if (!nextParams.get("limit")) {
      nextParams.set("limit", "99");
    }

    setSearchParams(nextParams);
  }

  return (
    <main>
            <h1>My Todo List</h1>
            
      {error && (
        <div role="alert">
                    <p>{error}</p>
                    
          <button
            type="button"
            onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
          >
                        Clear Error           
          </button>
                  
        </div>
      )}
            
      {filterError && (
        <div role="alert">
                    <p>{filterError}</p>
                    
          <button
            type="button"
            onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })}
          >
                        Clear Filter Error           
          </button>
                    
          <button type="button" onClick={handleResetFilters}>
                        Reset Filters           
          </button>
                  
        </div>
      )}
            
      <SortBy
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSortByChange={handleSortByChange}
        onSortDirectionChange={handleSortDirectionChange}
      />
            
      <FilterInput
        filterTerm={filterTerm}
        onFilterChange={handleFilterChange}
      />
            
      <StatusFilter />
            
      <TodoForm onAddTodo={addTodo} />
            {isTodoListLoading && <p>Loading todos...</p>}
            
      <TodoList
        todoList={todoList}
        dataVersion={dataVersion}
        statusFilter={statusFilter}
        onCompleteTodo={completeTodo}
        onUpdateTodo={updateTodo}
        onDeleteTodo={deleteTodo}
      />
            
      <div>
                
        <button
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={page <= 0}
        >
                    Previous Page         
        </button>
                <span> Page {page + 1} </span>
                
        <button
          type="button"
          onClick={() => handlePageChange(page + 1)}
          disabled={todoList.length < limit}
        >
                    Next Page         
        </button>
              
      </div>
          
    </main>
  );
}

export default TodosPage;
