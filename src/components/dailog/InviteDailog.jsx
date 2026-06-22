import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "react-toastify";
import { useInviteMemberMutation } from "../../queries/authQuery";
import Loader from "../customeui/Loader";

const InviteDailog = ({ id }) => {
  const [email, setEmail] = useState();
  const [response, setResponse] = useState(false);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const [inviteMember, { isLoading }] = useInviteMemberMutation();

  const sendEmailHandler = async () => {
    let a = validateEmail(email);
    if (!a) return toast.error("Please Enter Valid Email");
    const res = await inviteMember({ email, projectId: id });

    if (res?.data) setResponse(res?.data);
  };
  return (
    <Dialog className="dark border-none">
      <DialogTrigger className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition-colors hover:bg-slate-800">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          ></path>
        </svg>
        Invite
      </DialogTrigger>
      <DialogContent className="bg-black/5 backdrop-blur-xl text-white border-slate-600">
        <DialogHeader>
          <DialogTitle>Invite Member</DialogTitle>
          <DialogDescription></DialogDescription>
          <div className={`my-4 ${response?.success ? "hidden" : ""}`}>
            <div className="w-full mx-auto  rounded-lg">
              <Input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className={`my-4 ${response ? "" : "hidden"}`}>
            <p>{response?.data}</p>
          </div>

          <Button
            onClick={sendEmailHandler}
            className={`bg-white text-black hover:bg-text-white cursor-pointer ${
              response?.success ? "hidden" : ""
            }`}
          >
            Invite {isLoading ? <Loader /> : ""}
          </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default InviteDailog;
