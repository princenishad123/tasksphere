import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const sidebarMenu = [
    { name: "Dashboard", path: `` },
    { name: "Task Board", path: "task-board" },
  ];
  return (
    <aside className="w-54 h-[88vh] bg-black/5 border-r sticky top-20">
      <ul className="my-4">
        {sidebarMenu.map((item, index) => (
          <NavLink key={index} to={`${item.path}`}>
            <li
              className="hover:bg-slate-800 mx-4 my-2 cursor-pointer px-4 py-1 rounded-md"
              key={index}
            >
              {item.name}
            </li>
          </NavLink>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
