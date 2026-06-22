import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import MyButton from "../components/customeui/MyButton";
import { toast } from "react-toastify";
import { useCreateProjectMutation } from "../queries/projectQuery";
import Loader from "../components/customeui/Loader";
import { Helmet } from "react-helmet-async";
const CreateProject = () => {
  const [project, setProject] = useState({
    name: "",
    description: "",
    status: "Pending",
  });

  const [file, setFile] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [createProject, { isLoading }] = useCreateProjectMutation();
  const handleFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    setFile(file);
    reader.readAsDataURL(file);

    reader.onload = () => {
      let base64image = reader.result;
      setImageUrl(base64image);
    };
  };

  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!project.name || !project.description) {
      toast.error("Please fill all fields!");
    }

    const formData = new FormData();
    formData.append("name", project.name); // Append file
    formData.append("description", project.description); // Append file
    formData.append("logo", file); // Append file
    const { data, error } = await createProject(formData);

    if (data) {
      return toast.success(data?.message);
    }
    if (error) {
      return toast.error(error?.data?.message);
    }
  };
  return (
    <div>
      <Helmet>
        <title>Create a project</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      <div className="flex justify-center items-center min-h-[88vh]">
        <div className="w-full max-w-2xl  p-6 rounded-lg shadow-md border bg-black/10 border-slate-600">
          <h2 className="text-2xl font-semibold mb-8">Create Project</h2>
          <div className="flex items-center gap-10 my-4 flex-wrap">
            <div className="size-20 border border-slate-500 rounded-md overflow-hidden p-2">
              <img
                src={imageUrl || "./building.png"}
                alt="logo"
                className="object-cover "
              />
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="picture">Organization</Label>
              <Input
                id="picture"
                type="file"
                onChange={handleFile}
                Select=".png, .jpeg"
                className={"cursor-pointer"}
              />
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Project Name */}
            <div>
              <label className="block font-medium">Project Name</label>
              <input
                type="text"
                name="name"
                value={project.name}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-md"
                placeholder="Enter project name"
                required
              />
            </div>

            {/* Project Description */}
            <div>
              <label className="block font-medium">Description</label>
              <textarea
                name="description"
                value={project.description}
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-md"
                placeholder="Enter project description"
                rows="3"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              disabled={isLoading}
              className="flex justify-center gap-3 w-full cursor-pointer text-white font-semibold bg-gradient-to-r from-gray-800 to-black px-7 py-2 rounded-full border border-gray-600  duration-300 hover:text-gray-200  hover:from-black hover:to-gray-900"
            >
              Create Project {isLoading ? <Loader /> : ""}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;
