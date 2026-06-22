import React from "react";
import { useNavigate } from "react-router-dom";
import InviteDailog from "../dailog/InviteDailog";
import { useSelector } from "react-redux";

const ProjectCard = ({ name, logo, desciption, status, id, createdBy }) => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  return (
    <div key={id}>
      <div className="group relative sm:w-[30rem]">
        <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-emerald-500/10">
          <div className="absolute -left-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-70"></div>
          <div className="absolute -right-16 -bottom-16 h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-70"></div>

          <div className="relative p-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 opacity-20 blur-sm transition-opacity duration-300 group-hover:opacity-30"></div>

                  <img src={logo} alt="logo" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{id}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm text-slate-400">{name}</span>
                    <span className="inline-block h-1 w-1 rounded-full bg-slate-400"></span>
                  </div>
                </div>
              </div>

              <button className="group/save flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 transition-colors hover:bg-slate-800">
                <svg
                  className="h-5 w-5 text-slate-400 transition-colors group-hover/save:text-emerald-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  ></path>
                </svg>
              </button>
            </div>

            <div className="mt-6 p-2 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-3 text-bold py-1 text-xl text-emerald-500">
                Progresing
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-3 text-bold py-1 text-xl text-red-400">
                {status}
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                  <svg
                    className="h-4 w-4 text-emerald-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  {desciption}
                </p>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => navigate(`/dashboard/${id}`)}
                className="group/btn cursor-pointer relative flex-1 overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 p-px font-semibold text-white"
              >
                <div className="relative rounded-xl bg-slate-950 px-4 py-3 transition-all duration-300 group-hover/btn:bg-opacity-0">
                  <span className="relative flex items-center  justify-center gap-2">
                    Let's Start
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      ></path>
                    </svg>
                  </span>
                </div>
              </button>

              <div className={`${createdBy !== user?._id ? "hidden" : ""}`}>
                <InviteDailog id={id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
