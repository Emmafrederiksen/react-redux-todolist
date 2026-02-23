import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./todoSlice";

export default function TodoInput() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (!text.trim()) return;

        dispatch(addTodo(text));
        setText("");
    };

    return (
        <>
            <input 
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Hvad skal du nå i dag?.."
            />
            <button onClick={handleAdd} className="addBtn">
                Tilføj
            </button>    
        </>
    );
}