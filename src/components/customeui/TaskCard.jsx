import React from "react";
import { EllipsisVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import TaskDailog from "../dailog/TaskDailog";
import { timeAgo } from "../../lib/relativeTime";
const TaskCard = ({ task, allMembers }) => {
  return (
    <TaskDailog
      title={task?.title}
      description={task?.description}
      allMembers={allMembers}
      assignee={task?.assignedTo}
      createdBy={task?.createdBy}
      taskId={task._id}
    >
      <div className="max-w-sm  px-1  rounded-2xl bg-black/5 shadow-md relative cursor-default">
        <div className="flex items-center justify-between text-gray-300 ">
          <p
            className={`
            ${
              task.priority === "low"
                ? "text-green-500"
                : task.priority === "medium"
                ? "text-yellow-500"
                : task.priority === "high"
                ? "text-orange-500"
                : "text-red-600"
            }
            text-red-500 text-md font-semibold uppercase`}
          >
            {task?.status}
          </p>{" "}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-start my-2">
            {task?.title}
          </h2>
        </div>

        <div>
          <p className="text-start text-sm text-gray-300 line-clamp-2 overflow-hidden text-ellipsis">
            {task?.description}
          </p>
        </div>

        <div>
          <div className="flex flex-col justify-start items-start my-4">
            <div className="flex items-center gap-2">
              <div className="size-10 rounded-full overflow-hidden border border-slate-600">
                <img
                  src={task?.assignedTo?.avatar}
                  className="object-cover"
                  alt=""
                />
              </div>
              <div>
                <span className="text-[12px] text-start block">
                  Assigned to
                </span>
                <h2 className="text-sm text-start ">
                  @{task?.assignedTo?.name}
                </h2>
              </div>
            </div>
          </div>
          <h3 className="text-start text-gray-500">
            {timeAgo(task?.createdAt)}
          </h3>
        </div>
      </div>
    </TaskDailog>
  );
};

export default TaskCard;
