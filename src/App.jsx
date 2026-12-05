import { useContext, useEffect, useState } from "react";
import "./App.css";
import "./custom.css";
import "./todo-ui.css"; // ADDED: new todo form/list styles
import { todoContext } from "./TodoContext";

function App() {
  console.log("App Rendered");

  const {
    todoList,
    setTodoList,
    newTodo,
    setNewTodo,
    fetchData,
    handleAddbtn,
    handleDelete,
    markComplete,
  } = useContext(todoContext);

  useEffect(() => {
    console.log("useEffect() called");
    fetchData();
  }, []);

  // ADDED: Enter key and the Add button both go through this
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return; // ignore empty todos
    handleAddbtn();
  };

  // ADDED: used for the "x of y completed" line
  const doneCount = todoList.filter((t) => t.isCompleted).length;

  return (
    // CHANGED: styled wrapper instead of a fragment
    <div className="todo-app">
      <h1 className="todo-title">My Todo List</h1>

      {/* CHANGED: <form> replaces the loose input + button (onKeyDown no longer needed) */}
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          className="todo-input"
          type="text"
          placeholder="What needs to be done?"
          aria-label="New todo"
          onChange={(e) => setNewTodo(e.target.value)}
          value={newTodo}
        />
        <button className="todo-add" type="submit" disabled={!newTodo.trim()}>
          Add
        </button>
      </form>

      {/* REMOVED: <p>{newTodo}</p> (live echo of the input) */}

      {/* CHANGED: empty state + card list instead of a plain <ol> */}
      {todoList.length === 0 ? (
        <p className="todo-empty">No todos yet. Add your first one above.</p>
      ) : (
        <>
          <p className="todo-count">
            {doneCount} of {todoList.length} completed
          </p>
          <ul className="todo-list">
            {todoList.map((task) => (
              <li
                key={task.id}
                className={`todo-item ${task.isCompleted ? "is-done" : ""}`}
              >
                <span className="todo-name">{task.name}</span>
                <div className="todo-actions">
                  <button
                    className={`todo-btn toggle ${task.isCompleted ? "undo" : ""}`}
                    onClick={() => markComplete(task.id, task.isCompleted)}
                  >
                    {!task.isCompleted ? "Mark Complete" : "Undo"}
                  </button>
                  <button
                    className="todo-btn remove"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* CHANGED: footer headings turned into a simple footer row */}
      <footer className="todo-footer">
        <span>Contact Us</span>
        <span>About</span>
        <span>Careers</span>
      </footer>
    </div>
  );
}

export default App;