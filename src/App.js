import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Navbar from "./components/Navbar/Navbar";
import Board from "./components/Board/Board";
import { renameBoard } from "./redux/boardSlice";

import "./AppLayout.css";

function App() {
  const [rightPanel, setRightPanel] = useState(null);
  const closeRightPanel = () => setRightPanel(null);
  const dispatch = useDispatch();
  const { boards, activeBoardId } = useSelector((state) => state.board);
  const board = boards[activeBoardId];

  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState("");

  const startEdit = () => {
    setTempName(board?.name || "");
    setIsEditing(true);
  };

  const saveName = () => {
    const trimmed = tempName.trim();

    if (!trimmed) return;

    dispatch(
      renameBoard({
        id: activeBoardId,
        name: trimmed,
      }),
    );

    setIsEditing(false);
  };

  const cancelEdit = () => {
    setTempName(board?.name || "");
    setIsEditing(false);
  };

  return (
    <div className="app-layout">
      <Navbar setRightPanel={setRightPanel} />

      <div className="main-layout">
        <div className="board-section">
          <div className="board-header">
            {!isEditing ? (
              <h2 className="board-title" onClick={startEdit}>
                🗂 {board?.name || "Untitled Board"}
              </h2>
            ) : (
              <div className="board-edit-box">
                <input
                  autoFocus
                  className="board-title-input"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                />

                <div className="board-edit-actions">
                  <button className="save-btn" onClick={saveName}>
                    Save
                  </button>

                  <button className="cancel-btn" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <Board />
        </div>

        <div className={`right-sidebar ${rightPanel ? "open" : ""}`}>
          {/* ❌ Close Button */}
          {rightPanel && (
            <button className="close-sidebar" onClick={closeRightPanel}>
              ✖
            </button>
          )}

          {rightPanel === "calendar" && (
            <div className="sidebar-content">Calendar</div>
          )}

          {rightPanel === "notifications" && (
            <div className="sidebar-content">Notifications</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
