import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";

import { useUpdateTaskMutation } from "../../queries/projectQuery";
import Loader from "../customeui/Loader";
import { toast } from "react-toastify";

const priority = ["low", "medium", "high", "urgent"];

const TaskDialog = ({
  children,
  title,
  description,
  assignee,
  createdBy,
  allMembers,
  taskId,
}) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    priority: "",
    assignedTo: "",
  });

  const [updateTask, { isLoading }] = useUpdateTaskMutation();
  const handlePriority = (value) => {
    setFormData((prev) => ({ ...prev, priority: value }));
  };

  const handleAssignee = (value) => {
    setFormData((prev) => ({ ...prev, assignedTo: value }));
  };

  const handleTaskUpdate = async () => {
    const { data } = await updateTask({ task: taskId, data: formData });

    if (data) {
      toast.success(data?.message);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-black/50 backdrop-blur-xl text-white">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <div>
            <div className="flex items-center my-4 justify-center gap-4">
              <Select onValueChange={handlePriority}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Priority" />
                </SelectTrigger>
                <SelectContent className="bg-black text-white">
                  {priority?.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select onValueChange={handleAssignee}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Assignee" />
                </SelectTrigger>
                <SelectContent className="bg-black text-white">
                  {allMembers?.map((member) => (
                    <SelectItem
                      key={member?._id}
                      value={member?._id}
                      className="flex items-center gap-2"
                    >
                      <div className="size-8">
                        <img src={member?.avatar} alt={member?.name} />
                      </div>
                      {member?.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogDescription className="text-white text-xl">
            {description}
          </DialogDescription>

          <div className="flex justify-between">
            <div className="flex flex-col justify-start items-start my-4">
              <div className="flex items-center gap-2">
                <div className="size-10 rounded-full overflow-hidden border border-slate-600">
                  <img
                    src={assignee?.avatar}
                    className="object-cover"
                    alt={assignee?.name}
                  />
                </div>
                <div>
                  <span className="text-[12px] text-start block">
                    Assigned to
                  </span>
                  <h2 className="text-sm text-start">@{assignee?.name}</h2>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-start items-start my-4">
              <div className="flex items-center gap-2">
                <div className="size-10 rounded-full overflow-hidden border border-slate-600">
                  <img
                    src={createdBy?.avatar}
                    className="object-cover"
                    alt={createdBy?.name}
                  />
                </div>
                <div>
                  <span className="text-[12px] text-start block">
                    Created by
                  </span>
                  <h2 className="text-sm text-start">@{createdBy?.name}</h2>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={handleTaskUpdate}
            className="bg-white text-black hover:text-white cursor-pointer"
          >
            {isLoading ? <Loader /> : ""} Update
          </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default TaskDialog;
