import { useGetProjectsQuery } from "../queries/projectQuery";
import ProjectCard from "../components/customeui/ProjectCard";
import React from "react";
import Loader from "../components/customeui/Loader";
import { Helmet } from "react-helmet-async";

const Projects = () => {
  const { data, isLoading } = useGetProjectsQuery();

  return (
    <div>
      <Helmet>
        <title>All Projects</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <h1 className="m-4 text-xl font-semibold">Projects</h1>
      <div className="m-4 flex flex-wrap gap-6 max-lg:justify-center">
        {isLoading ? (
          <Loader />
        ) : data?.data.length > 0 ? (
          data?.data?.map((items) => (
            <ProjectCard
              name={items?.name}
              status={items?.status}
              desciption={items?.description}
              logo={items?.logo}
              id={items?._id}
              createdBy={items.createdBy}
            />
          ))
        ) : (
          <p>No projects available</p>
        )}
      </div>
    </div>
  );
};

export default Projects;
