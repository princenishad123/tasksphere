import React from "react";
import { ArrowUp } from "lucide-react";
const StatusCards = ({ key, title, value, change, description }) => {
  return (
    <div
      key={key}
      className="bg-black/10 border border-slate-600 shadow-lg rounded-2xl p-4 flex justify-between items-center w-64"
    >
      {/* Left Section */}
      <div>
        <p className="text-white  text-sm">{title}</p>
        <h2 className="text-2xl font-semibold">{value}</h2>
        <p className="text-green-500 text-sm flex items-center mt-1">
          <ArrowUp size={14} className="mr-1" />
          <span className="text-gray-400 ml-1">{description}</span>
        </p>
      </div>

      {/* Right Section - Icon */}
    </div>
  );
};

export default StatusCards;
