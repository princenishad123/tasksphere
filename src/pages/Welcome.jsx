import { Helmet } from "react-helmet-async";
import Loader from "../components/customeui/Loader";
import { useAcceptMemberMutation } from "../queries/authQuery";
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Welcome = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [acceptMember, { isLoading }] = useAcceptMemberMutation();
  const navigate = useNavigate();
  const handleAccept = async () => {
    const res = await acceptMember(token);
    if (res?.data?.success) navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-[90vh] bg-black/50">
      <Helmet>
        <title>Welcome on board</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <div className="relative bg-white px-10 py-20  rounded-2xl shadow-lg text-center w-4xl">
        {/* Confetti */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="animate-pulse">
            <span className="absolute top-4 left-8 text-red-500 text-lg">
              🎉
            </span>
            <span className="absolute top-6 right-10 text-yellow-500 text-lg">
              🎊
            </span>
            <span className="absolute bottom-6 left-10 text-blue-500 text-lg">
              🎉
            </span>
            <span className="absolute bottom-4 right-8 text-green-500 text-lg">
              🎊
            </span>
          </div>
        </div>

        {/* Celebration Icon */}
        <div className="text-7xl mb-4">🎉</div>

        {/* Title */}
        <h1 className="text-4xl font-semibold text-gray-800">
          Welcome on board !
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 mt-2">
          Ready to rock ultimate landing pages ?
        </p>

        {/* Button */}
        <button
          onClick={handleAccept}
          className="mt-4 px-6 py-2 bg-orange-500 text-white font-semibold rounded-lg shadow-md cursor-pointer hover:bg-orange-600 transition"
        >
          Accept Now {isLoading ? <Loader /> : ""}
        </button>
      </div>
    </div>
  );
};

export default Welcome;
