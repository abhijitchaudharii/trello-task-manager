import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: {
    task1: { id: "task1", content: "Create project structure" },
    task2: { id: "task2", content: "Implement drag and drop" }
  },

  columns: {
    todo: {
      id: "todo",
      title: "Todo",
      taskIds: ["task1"]
    },
    progress: {
      id: "progress",
      title: "In Progress",
      taskIds: ["task2"]
    },
    done: {
      id: "done",
      title: "Done",
      taskIds: []
    }
  },

  columnOrder: ["todo", "progress", "done"]
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {

    // 🔹 MOVE TASK (Drag & Drop)
    moveTask: (state, action) => {
      const { source, destination } = action.payload;

      const sourceColumn = state.columns[source.droppableId];
      const destColumn = state.columns[destination.droppableId];

      // same column
      if (source.droppableId === destination.droppableId) {

        const newTaskIds = [...sourceColumn.taskIds];

        const [removed] = newTaskIds.splice(source.index, 1);
        newTaskIds.splice(destination.index, 0, removed);

        sourceColumn.taskIds = newTaskIds;

      } else {

        // different columns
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
      const { columnId, content, id } = action.payload;

      state.tasks[id] = {
        id,
        content
      };

      state.columns[columnId].taskIds.push(id);
    },

    // 🔹 DELETE TASK
    deleteTask: (state, action) => {
      const { columnId, taskId } = action.payload;

      state.columns[columnId].taskIds =
        state.columns[columnId].taskIds.filter(
          (id) => id !== taskId
        );

      delete state.tasks[taskId];
    },

    // 🔹 EDIT TASK
    editTask: (state, action) => {
      const { taskId, content } = action.payload;

      if (state.tasks[taskId]) {
        state.tasks[taskId].content = content;
      }
    },

    // 🔹 ADD COLUMN
    addColumn: (state, action) => {
      const { columnId, title } = action.payload;

      state.columns[columnId] = {
        id: columnId,
        title,
        taskIds: []
      };

      state.columnOrder.push(columnId);
    },

    // 🔹 DELETE COLUMN
    deleteColumn: (state, action) => {
      const columnId = action.payload;

      // delete all tasks inside column
      const taskIds = state.columns[columnId].taskIds;

      taskIds.forEach((taskId) => {
        delete state.tasks[taskId];
      });

      delete state.columns[columnId];

      state.columnOrder = state.columnOrder.filter(
        (id) => id !== columnId
      );
    },

    // 🔹 RENAME COLUMN
    renameColumn: (state, action) => {
      const { columnId, title } = action.payload;

      if (state.columns[columnId]) {
        state.columns[columnId].title = title;
      }
    },

    // 🔹 REORDER COLUMNS (Drag)
    reorderColumns: (state, action) => {
      state.columnOrder = action.payload;
    }

  }
});

export const {
  moveTask,
  addTask,
  deleteTask,
  editTask,
  addColumn,
  deleteColumn,
  renameColumn,
  reorderColumns
} = boardSlice.actions;

export default boardSlice.reducer;