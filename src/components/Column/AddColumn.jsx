import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addColumn } from "../../redux/boardSlice";
import { v4 as uuid } from "uuid";

function AddColumn() {

  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {

    if (!title.trim()) return;

    dispatch(addColumn({
      columnId: uuid(),
      title
    }));

    setTitle("");
  };

  return (
    <div className="add-column">

      <input
        placeholder="New column..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add Column
      </button>

    </div>
  );
}

export default AddColumn;