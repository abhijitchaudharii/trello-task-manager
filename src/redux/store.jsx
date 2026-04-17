import { configureStore } from "@reduxjs/toolkit";
import boardReducer from "./boardSlice";

// Load state
const loadState = () => {
  try {
    const savedState = localStorage.getItem("boardState");
    if (!savedState) return undefined;

    const parsed = JSON.parse(savedState);

    // ✅ validate structure
    if (!parsed.boards || !parsed.activeBoardId) {
      return undefined; // fallback to fresh state
    }

    return {
      board: parsed,
    };
  } catch {
    return undefined;
  }
};

// Save state
const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state.board);
    localStorage.setItem("boardState", serializedState);
  } catch (err) {
    console.log(err);
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    board: boardReducer,
  },
  preloadedState,
});

// ✅ Debounced save
let timeout;
store.subscribe(() => {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    saveState(store.getState());
  }, 500);
});
