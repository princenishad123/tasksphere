import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useVerifyLinkMutation } from "../queries/authQuery";
import Loader from "../components/customeui/Loader";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";
const VerificationPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [verifyLink, { isLoading }] = useVerifyLinkMutation();

  const handleVerification = async () => {
    const res = await verifyLink(token);

    if (res?.error) toast.error(res?.error?.data?.message);

    if (res?.data) toast.success(res?.data?.message);

    if (res?.data.success) navigate("/");
  };
  return (
    <>
      <Helmet>
        <title>Verify Email</title>
        <meta name="description" content="Welcome to my website." />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <div className="flex flex-col items-center justify-center min-h-[90vh]  p-4">
        <div className="bg-black/10 border border-slate-600 shadow-lg rounded-2xl p-6 md:p-10 text-center w-full max-w-md">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2985/2985991.png" // Placeholder image
            alt="Email Verification"
            className="w-24 mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold  mb-2">
            Verify your email address
          </h2>
          <p className="mb-4">
            Please verify this email address by clicking the button below.
          </p>

          <button
            disabled={isLoading}
            onClick={handleVerification}
            className="bg-blue-600 text-white cursor-pointer px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full"
          >
            Verify your email {isLoading ? <Loader /> : ""}
          </button>
        </div>
      </div>
    </>
  );
};

export default VerificationPage;
