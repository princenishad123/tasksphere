import React, { useState } from "react";
import { Input } from "../ui/input";
import { Calendar } from "lucide-react";
import { DayPicker } from "react-day-picker";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { formateDate } from "../../lib/formateDate";
import { useCreateSprintMutation } from "../../queries/projectQuery";
import { toast } from "react-toastify";

const CreateSprint = ({ id }) => {
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState(null);

  const [createSprint, { isLoading }] = useCreateSprintMutation();

  const handleUpload = async () => {
    const from = formateDate(selected.from);
    const to = formateDate(selected.to);
    const dueDate = `${from} - ${to}`;

    const { data, error } = await createSprint({ project: id, name, dueDate });

    if (error?.data) {
      return toast.error(error?.data?.message);
    }
    if (data) {
      return toast.success(data?.message);
    }
  };

  return (
    <div className="border p-4 flex items-center rounded-xl border-slate-600 bg-black/10 transition-all">
      <div className="w-full">
        <label htmlFor="sprint" className="mx-1 block my-2">
          Sprint Name
        </label>
        <Input
          onChange={(e) => setName(e.target.value)}
          placeholder="RCJC"
          className="max-w-full"
        />
      </div>
      <div>
        <label htmlFor="sprint" className="mx-4 block my-2">
          Sprint Date
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none flex gap-2 justify-center mx-4 items-center border py-1 rounded-md w-72">
            <Calendar size={18} />
            {selected?.from?.toLocaleDateString() || "Select Date"}{" "}
            {selected ? "-" : ""} {selected?.to?.toLocaleDateString() || ""}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-black-5 mt-4 text-white border border-slate-500 bg-black/5 backdrop-blur-2xl w-auto p-2"
          >
            <DayPicker
              className="text-white"
              animate
              mode="range"
              selected={selected}
              onSelect={setSelected}
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button onClick={handleUpload} className="mt-10 cursor-pointer">
        {isLoading ? "creating.." : "Create Sprint"}
      </Button>
    </div>
  );
};

export default CreateSprint;
