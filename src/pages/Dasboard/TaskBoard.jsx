import { Button } from "../../components/ui/button";
import React, { useState, useCallback, useMemo } from "react";
import "./daypicker.css";
import "react-day-picker/style.css";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import Board from "../../sprintBoard/Board";
import Sprints from "../../components/dailog/Sprints";
import TaskCard from "../../components/customeui/TaskCard";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../components/ui/drawer";
import CreateSprint from "../../components/customeui/CreateSprint";
import { useParams } from "react-router-dom";
import {
  useAddTaskMutation,
  useGetSprintsQuery,
  useLazyGetTasksQuery,
  useUpdateTaskMutation,
} from "../../queries/projectQuery";
import { toast } from "react-toastify";

import Loader from "../../components/customeui/Loader";
import { Helmet } from "react-helmet-async";

const statuses = ["todo", "In progress", "In review", "Completed"];

const TaskBoard = () => {
  const { id } = useParams();

  // State for UI
  const [isCreateSprint, setIsCreateSprint] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [sprintId, setSprintId] = useState(null);

  // State for form (temporary until submission)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: null,
    priority: null,
  });

  // API Data
  const { data: sprints, isLoading } = useGetSprintsQuery(id);
  const [addTask, { isLoading: isTaskLoading }] = useAddTaskMutation();

  // Derived state (optimized with useMemo)
  const allSprints = useMemo(() => sprints?.data?.sprints || [], [sprints]);
  const allMembers = useMemo(() => sprints?.data?.members || [], [sprints]);
  const projectName = sprints?.data?.project?.name || "";

  // Tasks state
  const [tasks, setTasks] = useState([
    { _id: "1", name: "Complete task", status: statuses[0] },
  ]);

  const [getTasks, { isLoading: isTasksLoading }] = useLazyGetTasksQuery();

  // Improved sprint selection handler

  // Group tasks by status (optimized)
  const tasksByStatus = useMemo(
    () =>
      statuses.map((status) => tasks.filter((task) => task.status === status)),
    [tasks]
  );

  const handleSprintSelect = useCallback(
    async (selectedSprintId) => {
      try {
        if (sprintId === selectedSprintId) return;

        setSprintId(selectedSprintId);
        const { data } = await getTasks(selectedSprintId).unwrap();

        if (data) {
          setTasks(data);
          toast.success(data.message || "Tasks loaded successfully");
        } else {
          setTasks([]); // Agar empty response aaye to tasks reset karein
        }
      } catch (error) {
        toast.error(error.message || "Failed to load sprint tasks");
        console.error("Sprint tasks error:", error);
      }
    },
    [sprintId, getTasks]
  );

  // Drag-and-drop handlers (memoized)
  const handleDragging = useCallback((flag) => setIsDragging(flag), []);

  const handleDragStart = useCallback(
    (e, item) => {
      e.dataTransfer.setData("text/plain", item._id);
      handleDragging(true);
    },
    [handleDragging]
  );

  // Improved status update handler
  const [updateTask, { isLoading: updateTaskLoading }] =
    useUpdateTaskMutation();

  const handleUpdateTaskStatus = useCallback(
    async (taskId, newStatus) => {
      // Find the task by ID
      const taskToUpdate = tasks.find((task) => task._id === taskId);

      // If task's status is already newStatus, skip API call
      if (taskToUpdate?.status === newStatus) return;

      // Update local state
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task
        )
      );

      // API call to update task status
      const data = { status: newStatus };
      await updateTask({ task: taskId, data });

      setIsDragging(false);
    },
    [updateTask, tasks]
  );

  const handleDrop = useCallback(
    (e, newStatus) => {
      e.preventDefault();
      const taskId = e.dataTransfer.getData("text/plain");
      if (taskId) {
        handleUpdateTaskStatus(taskId, newStatus);
      }
    },
    [handleUpdateTaskStatus]
  );

  const handleDropOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  // Form handlers
  const handleAssigneeChange = (value) => {
    setFormData((prev) => ({ ...prev, assignedTo: value }));
  };

  const handlePriorityChange = (value) => {
    setFormData((prev) => ({ ...prev, priority: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!sprintId) {
      toast.error("Please select a sprint first!");
      return;
    }

    try {
      const newTask = {
        ...formData,
        project: id,
        sprint: sprintId,
      };
      const response = await addTask(newTask).unwrap();
      toast.success("Task created successfully!");

      // Add the new task to the board
      setTasks((prev) => [
        ...prev,
        {
          id: response.data._id, // Assuming API returns the new task ID
          name: formData.title,
          status: "Issues",
          description: formData.description,
          assignedTo: formData.assignedTo,
          priority: formData.priority,
        },
      ]);

      // Reset form
      setFormData({
        title: "",
        description: "",
        assignedTo: null,
        priority: null,
      });
    } catch (error) {
      toast.error("Failed to create task!");
      console.error(error);
    }
  };
  if (isLoading) return <Loader />;

  return (
    <div className="w-full h-auto">
      <Helmet>
        <title>Task board</title>
        <meta name="description" content="Profile page" />
        <meta name="keywords" content="React, Redux, Vite, RTK Query, SEO" />
      </Helmet>
      {/* Header */}
      <div className="flex items-center justify-between p-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-300 via-purple-300 to-indigo-500 text-transparent bg-clip-text">
          {projectName}
        </h1>

        <Button
          variant={isCreateSprint ? "destructive" : "default"}
          onClick={() => setIsCreateSprint(!isCreateSprint)}
        >
          {isCreateSprint ? "Cancel" : "Create Sprint"}
        </Button>
      </div>

      {/* Create Sprint Section */}
      {isCreateSprint && <CreateSprint id={id} />}

      {/* Sprints Section */}
      <div className="w-full h-auto">
        <Sprints data={allSprints} getSprintId={handleSprintSelect} />
      </div>

      <hr className="my-4" />

      {updateTaskLoading ? (
        <div className="relative w-full h-1 my-4 bg-gray-600 overflow-hidden rounded-full">
          <div
            className="absolute h-full w-1/3 bg-white"
            style={{
              animation: "slide 1.5s linear infinite",
            }}
          ></div>
        </div>
      ) : (
        ""
      )}
      {isTasksLoading ? (
        <div className="relative w-full h-1 my-4 bg-gray-600 overflow-hidden rounded-full">
          <div
            className="absolute h-full w-1/3 bg-white"
            style={{
              animation: "slide 1.5s linear infinite",
            }}
          ></div>
        </div>
      ) : (
        ""
      )}

      {/* Drag & Drop Board */}
      {sprintId ? (
        <div className="w-full flex items-start gap-4">
          {statuses?.map((status, idx) => (
            <div
              key={status}
              className="rounded-md min-h-[420px] bg-black/5 border border-slate-700 min-w-[300px]"
              onDrop={(e) => handleDrop(e, status)}
              onDragOver={handleDropOver}
            >
              <div className="flex justify-between items-center border-b border-slate-600 px-2">
                <h1 className="text-md p-2 font-semibold">{status}</h1>
                {status === "todo" && (
                  <Drawer>
                    <DrawerTrigger className="px-2 py-1 rounded-md text-sm bg-orange-500">
                      Create Issue
                    </DrawerTrigger>
                    <DrawerContent className="bg-black/0 backdrop-blur-xl">
                      <DrawerHeader>
                        <DrawerTitle className="text-xl max-w-xl mb-4 font-semibold text-white">
                          Create Issue
                        </DrawerTitle>
                        <DrawerDescription className="text-gray-200">
                          <form
                            onSubmit={handleFormSubmit}
                            className="max-w-xl mx-auto"
                          >
                            <div className="space-y-4">
                              <div>
                                <label
                                  htmlFor="title"
                                  className="font-medium mx-1 text-white block my-2"
                                >
                                  Title
                                </label>
                                <Input
                                  type="text"
                                  placeholder="Title"
                                  id="title"
                                  value={formData.title}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      title: e.target.value,
                                    })
                                  }
                                  required
                                />
                              </div>
                              <div>
                                <label
                                  htmlFor="description"
                                  className="font-medium mx-1 text-white block my-2"
                                >
                                  Description
                                </label>
                                <textarea
                                  placeholder="Description"
                                  id="description"
                                  className="w-full rounded-md border outline-none p-2 h-20"
                                  value={formData.description}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      description: e.target.value,
                                    })
                                  }
                                  required
                                />
                              </div>
                              <div className="flex gap-2">
                                <div className="w-full">
                                  <label
                                    htmlFor="assignee"
                                    className="font-medium mx-1 text-white block my-2"
                                  >
                                    Assignee
                                  </label>
                                  <Select
                                    onValueChange={handleAssigneeChange}
                                    value={formData.assignedTo}
                                  >
                                    <SelectTrigger className="w-full">
                                      <SelectValue placeholder="Select assignee" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-black text-white">
                                      {allMembers.map((member) => (
                                        <SelectItem
                                          key={member._id}
                                          value={member._id}
                                        >
                                          <div className="flex items-center gap-2">
                                            <img
                                              src={member.avatar}
                                              alt={member.name}
                                              className="size-8 rounded-full object-cover"
                                            />
                                            <span>{member.name}</span>
                                          </div>
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="w-full">
                                  <label
                                    htmlFor="priority"
                                    className="font-medium mx-1 text-white block my-2"
                                  >
                                    Priority
                                  </label>
                                  <Select
                                    onValueChange={handlePriorityChange}
                                    value={formData.priority}
                                  >
                                    <SelectTrigger className="w-full">
                                      <SelectValue placeholder="Select priority" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-black text-white">
                                      <SelectItem value="low">Low</SelectItem>
                                      <SelectItem value="medium">
                                        Medium
                                      </SelectItem>
                                      <SelectItem value="high">High</SelectItem>
                                      <SelectItem value="urgent">
                                        Urgent
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <Button
                                type="submit"
                                className="w-full mt-4"
                                disabled={isTaskLoading}
                              >
                                {isTaskLoading ? "Creating..." : "Create Task"}
                              </Button>
                            </div>
                          </form>
                        </DrawerDescription>
                      </DrawerHeader>
                    </DrawerContent>
                  </Drawer>
                )}
              </div>
              <div className="p-2 min-h-[200px]">
                {tasksByStatus[idx].map((items) => (
                  <div
                    key={items._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, items)}
                    onDragEnd={() => handleDragging(false)}
                    className={`mb-2 cursor-move p-4 bg-black border-t-2 border-slate-600 rounded-md
    ${isDragging ? "opacity-50" : "opacity-100"}
    ${
      items.priority === "low"
        ? "border-t-green-500"
        : items.priority === "medium"
        ? "border-t-yellow-500"
        : items.priority === "high"
        ? "border-t-orange-500"
        : "border-t-red-600" // Urgent
    }`}
                  >
                    <TaskCard task={items} allMembers={allMembers} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full ">
          <h2 className="text-center">Select Sprint to Work</h2>
        </div>
      )}
    </div>
  );
};

export default TaskBoard;
