import LoginWithGoogle from "../components/auth/LoginWithGoogle";
import { Input } from "../components/ui/input";
import React, { useState } from "react";
import LoginWithFacebook from "../components/auth/LoginWithFacebook";
import { Button } from "../components/ui/button";
import { useSignUpMutation } from "../queries/authQuery";
import { toast } from "react-toastify";
import EmailSendDailog from "../components/dailog/EmailSendDailog";
import Loader from "../components/customeui/Loader";
import { Helmet } from "react-helmet-async";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(true);
  const [signUp, { isLoading }] = useSignUpMutation();
  const [response, setResponse] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const res = await signUp(data);
    if (res?.error) {
      toast.error(res?.error?.data?.message);
    }

    if (res?.data) {
      setShowPopUp(true);
      setResponse(res?.data);
    }
  };

  const closePopUp = () => {
    setShowPopUp(false);
  };

  return (
    <>
      <Helmet>
        <title>Sign-up</title>
        <meta name="description" content="Welcome to my website." />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <div className="relative">
        <div className="w-full md:w-2xl mx-auto border px-8 py-4 rounded-2xl translate-y-8 border-slate-600">
          <h2 className="text-2xl font-semibold ">Sign up</h2>

          <form action="" onSubmit={handleSubmit} className="my-6">
            <div>
              <label htmlFor="name" className="">
                Name
              </label>
              <Input
                type="text"
                placeholder="Name"
                name="name"
                className={"bg-black/5 my-1 h-10"}
              />
            </div>
            <div>
              <label htmlFor="name" className="">
                Username
              </label>
              <Input
                type="text"
                placeholder="username"
                name="username"
                className={"bg-black/5 my-1 h-10"}
              />
            </div>
            <div className="mt-2">
              <label htmlFor="email" className="">
                Email
              </label>
              <Input
                type="email"
                placeholder="Email"
                name="email"
                className={"bg-black/5 my-1 h-10"}
              />
            </div>
            <div className="mt-2">
              <label htmlFor="password" className="">
                Password
              </label>
              <Input
                type={showPassword ? "password" : "text"}
                placeholder="password"
                name="password"
                className={"bg-black/5 my-1 h-10"}
              />
            </div>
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

              <span>Already have an account ?</span>
            </div>
            <br />
            <Button
              type="submit"
              disabled={isLoading}
              className={"cursor-pointer flex items-center"}
            >
              Sign-in{isLoading ? <Loader /> : ""}
            </Button>
          </form>
          {/* continue with another - hidden ko flex karna */}

          <div className="hidden items-center gap-1">
            <hr className="border border-slate-800 w-full" />
            <span>or</span>
            <hr className="border border-slate-800 w-full" />
          </div>

          <div className="hidden my-4 flex-wrap items-center justify-center gap-4 ">
            <LoginWithGoogle />
            <LoginWithFacebook />
          </div>
        </div>
        <div
          className={`absolute ${
            showPopUp ? "" : "hidden"
          } top-0 left-0 z-20 w-full h-auto`}
        >
          <EmailSendDailog closePopUp={closePopUp} />
        </div>
      </div>
    </>
  );
};

export default Signup;
