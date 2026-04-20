import React, { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import {
  deleteColumn,
  renameColumn,
  updateColumnColor,
} from "../../redux/boardSlice";

import TaskCard from "../TaskCard/TaskCard";
import AddTask from "../AddTask/AddTask";

const BOARD_COLORS = [
  "#4f46e5",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
];

const isDark = (color) => {
  if (!color) return false;
  const c = color.substring(1);
  const rgb = parseInt(c, 16);
  const r = (rgb >> 16) & 255;
  const g = (rgb >> 8) & 255;
  const b = rgb & 255;

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 150;
};

function Column({ column, tasks }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleRename = () => {
    if (!title.trim()) return;

    dispatch(
      renameColumn({
        columnId: column.id,
        title,
      }),
    );

    setIsEditing(false);
  };

  return (
    <>
      <div className="column">
        {/* 🔹 HEADER */}
        <div
          className="column-color-bar"
          style={{ background: column.color || "#4f46e5" }}
        />
        <div
          className="column-header"
          style={{
            background: column.color || "#7c3aed",
            color: isDark(column.color) ? "white" : "black",
          }}
        >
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
            <h3 onClick={() => setIsEditing(true)}>{column.title}</h3>
          )}

          <div className="column-actions">
            {/* 🎨 COLOR PICKER */}
            <div className="color-picker-wrapper">
              <button onClick={() => setShowColorPicker((prev) => !prev)}>
                🎨
              </button>

              {showColorPicker && (
                <div className="color-popover">
                  {BOARD_COLORS.map((color) => (
                    <div
                      key={color}
                      className={`color-circle ${column.color === color ? "selected" : ""}`}
                      style={{ background: color }}
                      onClick={() => {
                        dispatch(
                          updateColumnColor({ columnId: column.id, color }),
                        );
                        setShowColorPicker(false);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ❌ DELETE */}
            <button
              className="delete-column"
              onClick={() => setShowDeleteConfirm(true)}
            >
              ✕
            </button>
          </div>
        </div>

        {/* 🔹 TASK LIST */}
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

        {/* ➕ ADD TASK */}
        <AddTask columnId={column.id} />
      </div>

      {/* 🔥 DELETE CONFIRM MODAL */}
      {showDeleteConfirm && (
        <div
          className="modal-overlay"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div className="board-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Column</h3>

            <p>
              Are you sure you want to delete <b>{column.title}</b>?
            </p>

            <div className="confirm-actions">
              <button
                className="confirm-btn confirm-cancel"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>

              <button
                className="confirm-btn confirm-delete"
                onClick={() => {
                  dispatch(deleteColumn(column.id));
                  setShowDeleteConfirm(false);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Column;
