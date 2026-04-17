import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import CalendarModal from "./CalendarModal";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchQuery,
  setActiveBoard,
  addBoard,
} from "../../redux/boardSlice";
import { v4 as uuid } from "uuid";
import "./navbar.css";

function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [showCalendar, setShowCalendar] = useState(false);
  const { boards, activeBoardId } = useSelector((state) => state.board || {});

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

        <select
          value={activeBoardId || ""}
          onChange={(e) => dispatch(setActiveBoard(e.target.value))}
        >
          {Object.values(boards || {}).map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            dispatch(
              addBoard({
                id: uuid(),
                name: "New Board",
              }),
            )
          }
        >
          + Board
        </button>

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
          <button className="create-btn">+ Create</button>
          {/* Switch Button */}
          <button className="create-btn">Switch boards</button>
          {/* 📅 Calendar Button */}
          <button className="theme-btn" onClick={() => setShowCalendar(true)}>
            📅
          </button>

          {/* Notification Button */}
          <button className="theme-btn">🔔</button>

          {/* ✅ WORKING THEME TOGGLE */}
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Avatar */}
          <div className="avatar">U</div>
        </div>
      </div>

      {showCalendar && <CalendarModal onClose={() => setShowCalendar(false)} />}
    </>
  );
}

export default Navbar;
