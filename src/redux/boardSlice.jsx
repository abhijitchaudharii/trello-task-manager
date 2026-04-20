import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  boards: {
    board1: {
      id: "board1",
      name: "Default Board",
      tasks: {
        task1: { id: "task1", content: "Create project structure" },
        task2: { id: "task2", content: "Implement drag and drop" },
      },
      columns: {
        todo: {
          id: "todo",
          title: "Todo",
          color: "#4f46e5",
          taskIds: ["task1"],
        },
        progress: {
          id: "progress",
          title: "In Progress",
          color: "#4f46e5",
          taskIds: ["task2"],
        },
        done: {
          id: "done",
          title: "Done",
          color: "#4f46e5",
          taskIds: [],
        },
      },
      columnOrder: ["todo", "progress", "done"],
      searchQuery: "",
    },
  },
  activeBoardId: "board1",
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    // 🔹 SWITCH BOARD
    setActiveBoard: (state, action) => {
      state.activeBoardId = action.payload;
    },

    // 🔹 ADD BOARD
    addBoard: (state, action) => {
      const { id, name, color } = action.payload;

      state.boards[id] = {
        id,
        name,
        color,
        tasks: {},
        columns: {
          todo: { id: "todo", title: "Todo", taskIds: [] },
          progress: { id: "progress", title: "In Progress", taskIds: [] },
          done: { id: "done", title: "Done", taskIds: [] },
        },
        columnOrder: ["todo", "progress", "done"],
        searchQuery: "",
      };

      state.activeBoardId = id;
    },

    //Rename-Board

    renameBoard: (state, action) => {
      const { id, name } = action.payload;
      if (state.boards[id]) {
        state.boards[id].name = name;
      }
      console.log("rename payload:", action.payload);
    },

    // //Update-Board
    // updateBoardColor: (state, action) => {
    //   const { id, color } = action.payload;
    //   if (state.boards[id]) {
    //     state.boards[id].color = color;
    //   }
    // },

    // 🔹 DELETE BOARD
    deleteBoard: (state, action) => {
      delete state.boards[action.payload];

      const remaining = Object.keys(state.boards);
      state.activeBoardId = remaining[0] || null;
    },

    // 🔹 SEARCH
    setSearchQuery: (state, action) => {
      const board = state.boards[state.activeBoardId];
      if (board) {
        board.searchQuery = action.payload;
      }
    },

    // 🔹 MOVE TASK
    moveTask: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { source, destination } = action.payload;

      const sourceColumn = board.columns[source.droppableId];
      const destColumn = board.columns[destination.droppableId];

      if (source.droppableId === destination.droppableId) {
        const newTaskIds = [...sourceColumn.taskIds];
        const [removed] = newTaskIds.splice(source.index, 1);
        newTaskIds.splice(destination.index, 0, removed);
        sourceColumn.taskIds = newTaskIds;
      } else {
        const sourceTaskIds = [...sourceColumn.taskIds];
        const [removed] = sourceTaskIds.splice(source.index, 1);

        const destTaskIds = [...destColumn.taskIds];
        destTaskIds.splice(destination.index, 0, removed);

        sourceColumn.taskIds = sourceTaskIds;
        destColumn.taskIds = destTaskIds;
      }
    },

    // 🔹 ADD TASK
    addTask: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { columnId, content, id } = action.payload;

      board.tasks[id] = { id, content };
      board.columns[columnId].taskIds.push(id);
    },

    // 🔹 DELETE TASK
    deleteTask: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { columnId, taskId } = action.payload;

      board.columns[columnId].taskIds = board.columns[columnId].taskIds.filter(
        (id) => id !== taskId,
      );

      delete board.tasks[taskId];
    },

    // 🔹 EDIT TASK
    editTask: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { taskId, content } = action.payload;

      if (board.tasks[taskId]) {
        board.tasks[taskId].content = content;
      }
    },

    // 🔹 ADD COLUMN
    addColumn: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { columnId, title, color } = action.payload;

      board.columns[columnId] = {
        id: columnId,
        title,
        color: color || "#7c3aed",
        taskIds: [],
      };

      board.columnOrder.push(columnId);
    },

    updateColumnColor: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { columnId, color } = action.payload;

      if (board.columns[columnId]) {
        board.columns[columnId].color = color;
      }
    },

    // 🔹 DELETE COLUMN
    deleteColumn: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const columnId = action.payload;

      const taskIds = board.columns[columnId].taskIds;

      taskIds.forEach((taskId) => {
        delete board.tasks[taskId];
      });

      delete board.columns[columnId];

      board.columnOrder = board.columnOrder.filter((id) => id !== columnId);
    },

    // 🔹 RENAME COLUMN
    renameColumn: (state, action) => {
      const board = state.boards[state.activeBoardId];
      const { columnId, title } = action.payload;

      if (board.columns[columnId]) {
        board.columns[columnId].title = title;
      }
    },

    // 🔹 REORDER COLUMNS
    reorderColumns: (state, action) => {
      const board = state.boards[state.activeBoardId];
      board.columnOrder = action.payload;
    },
  },
});

export const {
  setActiveBoard,
  addBoard,
  deleteBoard,
  setSearchQuery,
  moveTask,
  addTask,
  deleteTask,
  editTask,
  addColumn,
  deleteColumn,
  renameColumn,
  reorderColumns,
  renameBoard,
  updateBoardColor,
  updateColumnColor,
} = boardSlice.actions;

export default boardSlice.reducer;
