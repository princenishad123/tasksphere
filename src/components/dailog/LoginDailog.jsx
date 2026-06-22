import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { useLoginMutation } from "../../queries/authQuery";
import { Button } from "../ui/button";
import { toast } from "react-toastify";
import Loader from "../customeui/Loader";
import { setLogin } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
const LoginDailog = () => {
  const [showPassword, setShowPassword] = useState(true);
  const [login, { isLoading }] = useLoginMutation();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const handleLogin = async () => {
    const res = await login(loginData);
    if (res?.error) return toast.error(res?.error?.data?.message);

    dispatch(setLogin(res?.data?.data));

    if (res?.data) {
      setOpen(false);
      toast.success(res?.data?.message);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen} className="dark border-none">
      <DialogTrigger className="cursor-pointer text-white font-semibold bg-gradient-to-r from-gray-800 to-black px-6 py-2 rounded-full border border-gray-600 hover:scale-105 duration-200 hover:text-gray-200 hover:border-gray-800 hover:from-black hover:to-gray-800">
        Login
      </DialogTrigger>
      <DialogContent className="bg-black/5 backdrop-blur-xl text-white border-slate-600">
        <DialogHeader>
          <DialogTitle>Login</DialogTitle>
          <DialogDescription></DialogDescription>
          <div className="my-4">
            <form action="">
              <Input
                type="text"
                name="email"
                value={loginData.email}
                className={"my-4"}
                placeholder="Email/Username"
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
              />
              <Input
                type={showPassword ? "password" : "text"}
                name="password"
                value={loginData.password}
                className={"my-4"}
                placeholder="Password"
                autoComplete="on"
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
              />
            </form>

            <div className="flex items-center justify-between flex-wrap">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="size-4"
                  name=""
                  onChange={() => setShowPassword(!showPassword)}
                  id="showPassword"
                />
                <label
                  htmlFor="showPassword"
                  className="select-none cursor-pointer mx-1"
                >
                  Show Password
                </label>
              </div>

              <span>Not yet an Account</span>
            </div>
          </div>
          <Button
            disabled={isLoading}
            onClick={handleLogin}
            className={"bg-white text-black hover:bg-text-white cursor-pointer"}
          >
            Login {isLoading ? <Loader /> : " "}
          </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default LoginDailog;
