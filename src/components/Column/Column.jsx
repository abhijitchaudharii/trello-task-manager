import React, { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import { deleteColumn, renameColumn } from "../../redux/boardSlice";

import TaskCard from "../TaskCard/TaskCard";
import AddTask from "../AddTask/AddTask";

function Column({ column, tasks }) {

  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);

  const handleRename = () => {
    if (!title.trim()) return;

    dispatch(renameColumn({
      columnId: column.id,
      title
    }));

    setIsEditing(false);
  };

  const handleDelete = () => {
    dispatch(deleteColumn(column.id));
  };

  return (
    <div className="column">

      {/* HEADER */}
      <div className="column-header">

        {isEditing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename();
            }}
            autoFocus
          />
        ) : (
          <h3 onClick={() => setIsEditing(true)}>
            {column.title}
          </h3>
        )}

        <button
          className="delete-column"
          onClick={handleDelete}
        >
          ✕
        </button>

      </div>

      {/* TASK LIST */}
      <Droppable droppableId={column.id}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="task-list"
          >

            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                columnId={column.id}
              />
            ))}

            {provided.placeholder}

          </div>
        )}
      </Droppable>

      {/* ADD TASK */}
      <AddTask columnId={column.id} />

    </div>
  );
}

export default Column;