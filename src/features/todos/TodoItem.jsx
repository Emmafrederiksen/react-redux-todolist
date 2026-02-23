import { useState } from "react";
import { useDispatch } from "react-redux";
import { removeTodo, toggleTodo, editTodo } from "./todoSlice";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (!editText.trim()) return;
    dispatch(editTodo({ id: todo.id, newText: editText }));
    setIsEditing(false);
  };

  return (
    <li className="todoItem">
      {isEditing ? (
        <>
          <input
            className="editInput"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <div className="iconGroup">
            {/* Save icon */}
            <button onClick={handleSave} className="iconBtn">
              ✔
            </button>

            {/* Cancel */}
            <button
              onClick={() => {
                setEditText(todo.text);
                setIsEditing(false);
              }}
              className="iconBtn"
            >
              ❌
            </button>
          </div>
        </>
      ) : (
        <>
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            className={`todoText ${todo.completed ? "completed" : ""}`}
          >
            {todo.text}
          </span>

          <div className="iconGroup">
            {/* Pencil */}
            <button
              onClick={() => setIsEditing(true)}
              className="iconBtn"
            >
              ✏️
            </button>

            {/* Delete */}
            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="iconBtn delete"
            >
              ❌
            </button>
          </div>
        </>
      )}
    </li>
  );
}