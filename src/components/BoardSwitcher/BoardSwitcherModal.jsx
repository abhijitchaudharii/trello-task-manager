import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveBoard,
  addBoard,
  deleteBoard,
  renameBoard,
  updateBoardColor,
} from "../../redux/boardSlice";
import { v4 as uuid } from "uuid";
import "./boardSwitcher.css";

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

function BoardSwitcherModal({ onClose, openCreate = false }) {
  const dispatch = useDispatch();
  const { boards, activeBoardId } = useSelector((state) => state.board || {});
  const [search, setSearch] = useState("");

  const [selectedColor, setSelectedColor] = useState(BOARD_COLORS[0]);
  const [showCreate, setShowCreate] = useState(openCreate);
  const [newBoardName, setNewBoardName] = useState("");
  const [editingBoardId, setEditingBoardId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  // Clear input when panel closes
  useEffect(() => {
    if (!showCreate) setNewBoardName("");
  }, [showCreate]);

  // Filter boards
  const filteredBoards = Object.values(boards || {}).filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="board-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h2>Boards</h2>
          <button onClick={onClose}>✖</button>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search boards..."
          className="board-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Create Panel */}
        {showCreate && (
          <div className="create-board-panel">
            <input
              type="text"
              placeholder="Board name"
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              className="board-input"
              autoFocus
            />

            <div className="color-picker">
              {BOARD_COLORS.map((color) => (
                <div
                  key={color}
                  className={`color-circle ${
                    selectedColor === color ? "selected" : ""
                  }`}
                  style={{ background: color }}
                  onClick={() => setSelectedColor(color)} // ✅ FIXED
                />
              ))}
            </div>

            <button
              className="create-confirm"
              onClick={() => {
                if (!newBoardName.trim()) return;

                dispatch(
                  addBoard({
                    id: uuid(),
                    name: newBoardName.trim(),
                    color: selectedColor,
                  }),
                );

                setShowCreate(false);
                setNewBoardName("");
                setSelectedColor(BOARD_COLORS[0]);
              }}
            >
              Create Board
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="board-grid">
          {/* Create Card */}
          <div
            className="board-card create-card"
            onClick={() => setShowCreate(true)}
          >
            <span>+ Create new board</span>
          </div>

          {/* Boards */}
          {filteredBoards.map((b) => {
            const bgColor = b.color || "#4f46e5";

            return (
              <div
                key={b.id}
                className={`board-card ${
                  b.id === activeBoardId ? "active" : ""
                }`}
                style={{ background: bgColor }}
                onClick={() => {
                  if (b.id === activeBoardId) return;

                  dispatch(setActiveBoard(b.id));
                  setShowCreate(false);
                  onClose();
                }}
              >
                <div className="board-title">{b.name}</div>

                {/* ⚙️ ACTION MENU */}
                <div className="board-actions">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setRenameTarget(b);
                      setRenameValue(b.name);
                    }}
                  >
                    ✏️
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(b); // store full board
                    }}
                  >
                    🗑️
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingBoardId(b.id); // open color picker
                    }}
                  >
                    🎨
                  </button>
                </div>

                {editingBoardId === b.id && (
                  <div
                    className="color-popover-overlay"
                    onClick={() => setEditingBoardId(null)}
                  >
                    <div
                      className="color-popover"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {BOARD_COLORS.map((color) => (
                        <div
                          key={color}
                          className="color-circle big"
                          style={{ background: color }}
                          onClick={() => {
                            dispatch(
                              updateBoardColor({ id: editingBoardId, color }),
                            );
                            setEditingBoardId(null);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {renameTarget && (
          <div className="modal-overlay" onClick={() => setRenameTarget(null)}>
            <div className="board-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Rename Board</h3>

              <input
                className="board-input"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (!renameValue.trim()) return;

                    dispatch(
                      renameBoard({
                        id: renameTarget.id,
                        name: renameValue.trim(),
                      }),
                    );

                    setRenameTarget(null);
                  }
                }}
              />

              <div className="confirm-actions">
                <button
                  className="confirm-btn confirm-cancel"
                  onClick={() => setRenameTarget(null)}
                >
                  Cancel
                </button>

                <button
                  className="confirm-btn confirm-delete"
                  onClick={() => {
                    if (!renameValue.trim()) return;

                    dispatch(
                      renameBoard({
                        id: renameTarget.id,
                        name: renameValue.trim(),
                      }),
                    );

                    setRenameTarget(null);
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        {deleteTarget && (
          <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
            <div className="board-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Delete Board</h3>
              <p>
                Are you sure you want to delete <b>{deleteTarget.name}</b>?
              </p>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button
                  className="confirm-btn confirm-cancel"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>

                <button
                  className="confirm-btn confirm-delete"
                  style={{ background: "#ef4444", color: "white" }}
                  onClick={() => {
                    dispatch(deleteBoard(deleteTarget.id));
                    setDeleteTarget(null);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BoardSwitcherModal;
