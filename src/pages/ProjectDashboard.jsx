import Sidebar from "../components/customeui/Sidebar";
import React from "react";

import { Outlet } from "react-router-dom";

const ProjectDashboard = () => {
  return (
    <div className="w-full h-auto">
      <div className="w-full flex h-auto">
        <div className="max-md:hidden">
          <Sidebar />
        </div>
        <div className="px-4 mx-auto w-full">
          <header className="text-xl p-4">Dashboard</header>

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;
