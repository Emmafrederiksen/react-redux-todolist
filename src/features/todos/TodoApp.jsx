import "./todo.css";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export default function TodoApp() {
    return (
        <div className="ToDoContainer">
            <h1>What TODO today?</h1>
            <TodoInput />
            <TodoList />
        </div>
    );
}