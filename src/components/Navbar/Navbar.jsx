import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import CalendarModal from "./CalendarModal";
import { useDispatch } from "react-redux";
import BoardSwitcherModal from "../BoardSwitcher/BoardSwitcherModal";
import { setSearchQuery } from "../../redux/boardSlice";
import "./navbar.css";

function Navbar({ setRightPanel }) {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showCalendar, setShowCalendar] = useState(false);
  // const { boards, activeBoardId } = useSelector((state) => state.board || {});

  //board switcher
  const [showBoardModal, setShowBoardModal] = useState(false);

  const dispatch = useDispatch();

  // Apply theme to body + save
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className="navbar">
        {/* 🔹 Left: Logo */}
        <div className="logo">Task-Manager</div>

        {/* 🔹 Center: Search */}
        <div className="search-container">
          <div className="search-box">
            <span className="search-icon">
              <FiSearch />
            </span>
            <input
              type="text"
              className="search"
              placeholder="Search tasks..."
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
          </div>
        </div>

        {/* 🔹 Right: Actions */}
        <div className="nav-actions">
          {/* Create Button */}
          <button
            className="create-btn"
            onClick={() => {
              setShowBoardModal(true);
            }}
          >
            + Create
          </button>
          {/* Switch Button */}
          {/* <button className="create-btn">Switch boards</button> */}

          <button
            className="create-btn"
            onClick={() => setShowBoardModal(true)}
          >
            Switch Boards
          </button>

          {/* 📅 Calendar Button */}
          <button className="theme-btn" onClick={() => setRightPanel("calendar")}>
            📅
          </button>

          {/* Notification Button */}
          <button className="theme-btn" onClick={() => setRightPanel("notifications")}>🔔</button>

          {/* ✅ WORKING THEME TOGGLE */}
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Avatar */}
          <div className="avatar">U</div>
        </div>
      </div>

      {showCalendar && <CalendarModal onClose={() => setShowCalendar(false)} />}
      {showBoardModal && (
        <BoardSwitcherModal
          onClose={() => setShowBoardModal(false)}
          openCreate={true}
        />
      )}
    </>
  );
}

export default Navbar;
