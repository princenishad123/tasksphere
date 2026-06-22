import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import Loader from "../components/customeui/Loader";

const ProtectedRoute = () => {
  const { user, isLoading } = useAuth();
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    // Check if auth state is still loading
    if (isLoading) {
      setShowLoader(true);
      return;
    }

    // When auth state is resolved
    setShowLoader(false);
  }, [user, isLoading]);

  // Show loader while checking auth state
  if (showLoader) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  // Redirect if not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Render protected routes
  return <Outlet />;
};

export default ProtectedRoute;
