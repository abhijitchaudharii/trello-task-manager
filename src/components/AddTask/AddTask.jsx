import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../redux/boardSlice";
import { v4 as uuid } from "uuid";

function AddTask({ columnId }) {

  const dispatch = useDispatch();
  const [text, setText] = useState("");

  // 🔹 Add new task
  const handleAdd = () => {

    if (!text.trim()) return;

    dispatch(addTask({
      columnId,
      content: text,
      id: uuid()
    }));

    setText("");
  };

  return (
    <div className="add-task">

      <input
        type="text"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd();
        }}
      />

      <button onClick={handleAdd}>
        Add
      </button>

    </div>
  );
}

export default AddTask;