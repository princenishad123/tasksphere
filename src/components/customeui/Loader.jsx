import React from "react";

const Loader = ({ size = 4, color }) => {
  return (
    <div className="flex justify-center items-center">
      <div
        style={{ borderTopColor: color || "white" }}
        className={`size-${size} border-2 border-black border-solid border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default Loader;
