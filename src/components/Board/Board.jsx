import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import Column from "../Column/Column";
import AddColumn from "../Column/AddColumn";
import { moveTask, reorderColumns } from "../../redux/boardSlice";
import "./Board.css";

function Board() {
  const { boards, activeBoardId } = useSelector((state) => state.board);

  const board = boards[activeBoardId];
  const dispatch = useDispatch();

  const { tasks, columns, columnOrder, searchQuery } = board;

  const onDragEnd = (result) => {
    const { source, destination, type } = result;

    if (!destination) return;

    // 👉 COLUMN DRAGGING
    if (type === "column") {
      const newColumnOrder = Array.from(board.columnOrder);

      const [removed] = newColumnOrder.splice(source.index, 1);
      newColumnOrder.splice(destination.index, 0, removed);

      dispatch(reorderColumns(newColumnOrder));
      return;
    }

    // 👉 TASK DRAGGING
    dispatch(moveTask({ source, destination }));
  };

  return (
    <div className="board-wrapper">
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable
          droppableId="all-columns"
          direction="horizontal"
          type="column"
        >
          {(provided) => (
            <div
              className="board-container"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {columnOrder.map((columnId, index) => {
                const column = columns[columnId];
                const filteredTasks = column.taskIds
                  .map((taskId) => tasks[taskId])
                  .filter(Boolean)
                  .filter((task) =>
                    task.content
                      .toLowerCase()
                      .includes((searchQuery || "").toLowerCase()),
                  );

                return (
                  <Draggable
                    key={column.id}
                    draggableId={column.id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <Column
                          column={column}
                          tasks={filteredTasks}
                          searchQuery={searchQuery}
                        />
                      </div>
                    )}
                  </Draggable>
                );
              })}

              {provided.placeholder}

              {/* ➕ Add Column */}
              <div className="add-column">
                <AddColumn />
              </div>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default Board;
