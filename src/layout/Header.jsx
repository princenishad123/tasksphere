import { NavLink } from "react-router-dom";
import LoginDailog from "../components/dailog/LoginDailog";
import React from "react";
import ProfileDailog from "../components/dailog/ProfileDailog";
import { SquarePen } from "lucide-react";
import { useSelector } from "react-redux";
const Header = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="w-full sticky top-0 z-50 menusBox h-16 border md:px-16 flex items-center justify-between">
      <div>
        <img className="w-30" src="./logo.svg" alt="" />
      </div>

      <div className="flex items-center gap-4">
        <ul>
          <NavLink to={"/"}>
            <li className="inline-block mx-4">Home</li>
          </NavLink>
          <NavLink to={"/sign-up"}>
            <li className={` mx-4 ${user ? "hidden" : "inline-block"}`}>
              Sign-up
            </li>
          </NavLink>

          <li className={` mx-4 ${user ? "hidden" : "inline-block"}`}>
            <LoginDailog />
          </li>
        </ul>
        <NavLink to={"/create-project"}>
          <button
            className={` ${
              user ? "flex" : "hidden"
            } items-center text-sm py-2 px-4 gap-4 rounded-sm bg-red-500 text-white cursor-pointer text-semibold`}
          >
            <SquarePen size={18} /> Create Project
          </button>
        </NavLink>

        <div className={`${user ? "" : "hidden"}`}>
          <ProfileDailog user={user} />
        </div>
      </div>
    </nav>
  );
};

export default Header;
