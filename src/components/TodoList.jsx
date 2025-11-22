import React from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  addTodo,
  clearTodos,
  completeTodo,
  deleteTodo,
  editTodo,
} from "../features/todoSlice";

function TodoList() {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);

  const handleAddTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text.trim()));
      setText("");
    }
  };

  const handleEditTodo = (id) => {
    dispatch(editTodo({ id, newText: editText }));
    setEditId(null);
    setEditText("");
  };
  return (
    <div>
      <h1>TodoList 📕</h1>
      <input
        type="text"
        placeholder="Enter a todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add</button>
      <button onClick={() => dispatch(clearTodos())}>Clear</button>
      <ul>
        {todos.length === 0 && <h1>No Todos Yet</h1>}
        {todos.map((todo) => (
          <li
            style={{ textDecoration: todo.complete ? "line-through" : "none" }}
            key={todo.id}
          >
            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  placeholder="Enter a todos"
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleEditTodo(todo.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {todo.text}
                <button onClick={() => dispatch(completeTodo(todo.id))}>
                  {todo.complete ? "none" : "complete✅"}
                </button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Delete❌
                </button>
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                >
                  Edit✏️
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
