import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout/Layout";
import useAuth from "./hooks/useAuth";
import ProtectedRoute from "./private/ProtectedRoute";
import Loader from "./components/customeui/Loader";

// Lazy-loaded components
const Home = lazy(() => import("./pages/Home"));
const Signup = lazy(() => import("./pages/Signup"));
const Welcome = lazy(() => import("./pages/Welcome"));
const VerificationPage = lazy(() => import("./pages/VerificationPage"));
const CreateProject = lazy(() => import("./pages/CreateProject"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDashboard = lazy(() => import("./pages/ProjectDashboard"));
const Dashboard = lazy(() => import("./pages/Dasboard/Dashboard"));
const TaskBoard = lazy(() => import("./pages/Dasboard/TaskBoard"));
const Profile = lazy(() => import("./pages/Profile"));

const App = () => {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-black">
        <Loader size={20} />
      </div>
    );
  }

  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <Suspense
              fallback={
                <div className="w-full min-h-[88vh] flex items-center justify-center ">
                  <Loader size={20} />
                </div>
              }
            >
              <Home />
            </Suspense>
          ),
        },
        {
          path: "/sign-up",
          element: (
            <Suspense
              fallback={
                <div className="w-full min-h-[88vh] flex items-center justify-center ">
                  <Loader size={20} />
                </div>
              }
            >
              <Signup />
            </Suspense>
          ),
        },
        {
          path: "/invite",
          element: (
            <Suspense
              fallback={
                <div className="w-full min-h-[88vh] flex items-center justify-center ">
                  <Loader size={20} />
                </div>
              }
            >
              <Welcome />
            </Suspense>
          ),
        },
        {
          path: "/verify-email",
          element: (
            <Suspense
              fallback={
                <div className="w-full min-h-[88vh] flex items-center justify-center ">
                  <Loader size={20} />
                </div>
              }
            >
              <VerificationPage />
            </Suspense>
          ),
        },
        {
          path: "/create-project",
          element: <ProtectedRoute />,
          children: [
            {
              path: "",
              element: (
                <Suspense
                  fallback={
                    <div className="w-full min-h-[88vh] flex items-center justify-center ">
                      <Loader size={16} />
                    </div>
                  }
                >
                  <CreateProject />
                </Suspense>
              ),
            },
          ],
        },
        {
          path: "/projects",
          element: <ProtectedRoute />,
          children: [
            {
              path: "",
              element: (
                <Suspense
                  fallback={
                    <div className="w-full min-h-[88vh] flex items-center justify-center ">
                      <Loader size={16} />
                    </div>
                  }
                >
                  <Projects />
                </Suspense>
              ),
            },
          ],
        },
        {
          path: "/dashboard/:id",
          element: <ProtectedRoute />,
          children: [
            {
              path: "",
              element: (
                <Suspense
                  fallback={
                    <div className="w-full min-h-[88vh] flex items-center justify-center ">
                      <Loader size={16} />
                    </div>
                  }
                >
                  <ProjectDashboard />
                </Suspense>
              ),
              children: [
                {
                  path: "",
                  element: (
                    <Suspense
                      fallback={
                        <div className="w-full min-h-[88vh] flex items-center justify-center ">
                          <Loader size={16} />
                        </div>
                      }
                    >
                      <Dashboard />
                    </Suspense>
                  ),
                },
                {
                  path: "task-board",
                  element: (
                    <Suspense
                      fallback={
                        <div className="w-full min-h-[88vh] flex items-center justify-center ">
                          <Loader size={16} />
                        </div>
                      }
                    >
                      <TaskBoard />
                    </Suspense>
                  ),
                },
              ],
            },
          ],
        },
        {
          path: "/profile/:userId",
          element: <ProtectedRoute />,
          children: [
            {
              path: "",
              element: (
                <Suspense
                  fallback={
                    <div className="w-full min-h-[88vh] flex items-center justify-center ">
                      <Loader size={16} />
                    </div>
                  }
                >
                  <Profile />
                </Suspense>
              ),
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
