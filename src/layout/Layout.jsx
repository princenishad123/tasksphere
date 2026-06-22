import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
const Layout = () => {
  return (
    <div className="dark w-full h-screen  bg-black text-white relative ">
      <div className="fixed top-0 left-0 w-full h-screen ">
        {/* here is all overlay layout */}
        <div>
          <div className="w-0 h-96 customShadow rounded-full  fixed top-20 right-72 max-lg:right-44 max-md:right-28 max-sm:right-5 shadow-2xs shadow-indigo-400 rotate-z-45"></div>
          <div className="w-0 h-72 customShadow2 rounded-full  fixed bottom-44 left-72 max-lg:left-44 max-md:left-28 max-sm:left-5 shadow-2xl shadow-indigo-400"></div>
        </div>
      </div>

      <div className=" w-full overflow-x-hidden overflow-y-scroll scroll-smooth h-screen mainSection fixed  top-0 left-0 z-50">
        <Header />
        <main className="mainSection menusBox min-h-[100vh] w-full ">
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Layout;
