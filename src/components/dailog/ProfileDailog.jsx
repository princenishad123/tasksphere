import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { NavLink } from "react-router-dom";

import { useLogOutMutation } from "../../queries/authQuery";
import Loader from "../customeui/Loader";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setLogout } from "../../features/auth/authSlice";
const ProfileDailog = ({ user }) => {
  const [logOut, { isLoading }] = useLogOutMutation();
  const dispatch = useDispatch();
  const handleLogout = async () => {
    toast.promise(
      logOut().then(() => {
        dispatch(setLogout());
      }), // This is your promise
      {
        pending: "Logging out...", // Loading state
        success: "Logged out successfully!", // Success state
        error: "Logout failed! Please try again.", // Error state
      }
    );
  };
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none ">
          <Avatar>
            <AvatarImage className={"cursor-pointer"} src={user?.avatar} />
            <AvatarFallback
              className={"text-xl font-semibold border cursor-pointer"}
            >
              {user?.name[0]}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={
            "bg-black mt-4 text-white border border-slate-500 w-54 p-2"
          }
        >
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <NavLink to={`/profile/@${user?.username}`}>
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </NavLink>

          <NavLink to="/projects">
            <DropdownMenuItem>Projects & Invites</DropdownMenuItem>
          </NavLink>
          <DropdownMenuItem onClick={handleLogout}>
            {isLoading ? <Loader /> : "Logout"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileDailog;
