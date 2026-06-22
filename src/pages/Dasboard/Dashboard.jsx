import React, { useEffect } from "react";
import DoughnutChart from "../../components/charts/DoughnutChart";
import PieChart from "../../components/charts/PieChart";
import StatusCards from "../../components/customeui/StatusCards";

import { useGetDashboardStatusQuery } from "../../queries/projectQuery";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/customeui/Loader";
import { Helmet } from "react-helmet-async";

const Dashboard = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetDashboardStatusQuery(id);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error?.message || "Failed to load dashboard data");
    }
  }, [error]);

  // Extract data directly without unnecessary state
  const { overview, taskPriority, taskStatus } = data?.data || {};

  if (isLoading) {
    return <Loader />;
  }

  // Status card data
  const statusCardsData = [
    {
      title: "Total Tasks",
      value: overview?.totalTasks || 0,
      change: 12, // You might want to calculate this from your data
      description: "All project tasks",
    },
    {
      title: "Completed Tasks",
      value: taskStatus?.completed || 0,
      change: 8,
      description: "Finished tasks",
    },
    {
      title: "In Progress",
      value: taskStatus?.inProgress || 0,
      change: 3,
      description: "Active work",
    },
    {
      title: "Overdue Sprints",
      value: overview?.overdueSprints || 0,
      change: -2,
      description: "Late milestones",
    },
  ];

  return (
    <div className="space-y-8 p-4">
      <Helmet>
        <title>Dashboard</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      {/* Status Cards Section */}
      <div className="w-full flex items-center justify-center gap-8 flex-wrap">
        {statusCardsData.map((card, index) => (
          <StatusCards
            key={index}
            title={card.title}
            value={card.value}
            change={card.change}
            description={card.description}
          />
        ))}
      </div>

      {/* Charts Section */}
      <div className="w-full flex flex-wrap justify-evenly">
        <div className="bg-black/5 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">
            Task Status Distribution
          </h3>
          <DoughnutChart
            data={{
              labels: ["Completed", "In Progress", "In Review", "Todo"],
              datasets: [
                {
                  data: [
                    taskStatus?.completed || 0,
                    taskStatus?.inProgress || 0,
                    taskStatus?.inReview || 0,
                    taskStatus?.todo || 0,
                  ],
                  backgroundColor: [
                    "#4CAF50", // green
                    "#2196F3", // blue
                    "#FFC107", // amber
                    "#ed1c1c", // grey
                  ],
                  hoverBackgroundColor: [
                    "#4CAF50", // green
                    "#2196F3", // blue
                    "#FFC107", // amber
                    "#ed1c1c", // grey
                  ],
                },
              ],
            }}
          />
        </div>

        <div className="bg-black/5 p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Task Priority</h3>
          <PieChart
            data={{
              labels: ["low", "medium", "high", "urgent"],
              datasets: [
                {
                  data: [
                    taskPriority?.medium || 0,
                    taskPriority?.low || 0,
                    taskPriority?.high || 0,
                    taskPriority?.urgent || 0,
                  ],
                  backgroundColor: [
                    "#FF3300", // green
                    "#000033", // blue
                    "#993399", // amber
                    "#ed1c1c", // grey
                  ],
                  hoverBackgroundColor: [
                    "#FF3300", // green
                    "#000033", // blue
                    "#993399", // amber
                    "#ed1c1c", // grey
                  ],
                },
              ],
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
