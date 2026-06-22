import React from "react";

const EmailSendDailog = ({ closePopUp }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center min-h-[88vh] bg-black/40 backdrop-blur-2xl p-4
`}
    >
      <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10 text-center w-full max-w-md">
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
          <svg
            className="w-10 h-10 text-green-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Verification Email Sent!
        </h2>
        <p className="text-gray-600 mb-4">
          We have successfully sent a verification email to your registered
          email address. Please check your inbox and follow the instructions to
          verify your email.
        </p>
        <p className="text-sm text-gray-500 mb-4">
          If you don’t receive the email within a few minutes, check your spam
          folder or{" "}
          <a href="#" className="text-blue-500 font-medium">
            contact us
          </a>{" "}
          for assistance.
        </p>
        <button
          onClick={closePopUp}
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 cursor-pointer transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default EmailSendDailog;
