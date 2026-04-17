import React, { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import { deleteTask, editTask } from "../../redux/boardSlice";

function TaskCard({ task, index, columnId }) {

  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.content);

  // 🔹 Delete task
  const handleDelete = () => {
    dispatch(deleteTask({
      columnId,
      taskId: task.id
    }));
  };

  // 🔹 Save edited task
  const handleSave = () => {

    if (!text.trim()) return;

    dispatch(editTask({
      taskId: task.id,
      content: text
    }));

    setIsEditing(false);
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (

        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card ${snapshot.isDragging ? "dragging" : ""}`}
        >

          {isEditing ? (

            <div>

              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave();
                }}
                onBlur={handleSave}
                autoFocus
              />

            </div>

          ) : (

            <div className="task-content">

              {/* Task text */}
              <span onDoubleClick={() => setIsEditing(true)}>
                {task.content}
              </span>

              {/* Delete button */}
              <button
                className="delete-task"
                onClick={handleDelete}
              >
                ✕
              </button>

            </div>

          )}

        </div>

      )}
    </Draggable>
  );
}

export default TaskCard;