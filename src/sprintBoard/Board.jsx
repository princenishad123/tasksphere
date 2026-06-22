import React from "react";

const Board = ({ children, handleDrop, handleDropOver, status, index }) => {
  return (
    <div
      onDrop={(e) => handleDrop(e, status[index])}
      onDragOver={handleDropOver}
      className="w-72 min-h-96 "
    >
      {children}
    </div>
  );
};

export default Board;
