"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../components/ui/popover";

const Sprints = ({ data = [], getSprintId }) => {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(data[0]?.name);

  const handleSelect = (id, name) => {
    setValue(name);
    getSprintId(id);

    setOpen(false);
  };
  return (
    <div className="w-auto flex flex-wrap items-center  gap-4  ">
      <div className="w-[100%] max-lg:w-[70%] max-md:w-[50%] max-sm:w-[100%] my-4">
        <Popover open={open} onOpenChange={setOpen} className="w-full">
          <PopoverTrigger asChild>
            <Button
              className={"w-full text-start flex justify-between flex-wrap "}
              variant="outline"
              role="combobox"
              aria-expanded={open}
            >
              {value
                ? data?.find((item) => item.name === value)?.name
                : "Select Sprint..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className={
              "w-4xl max-lg:w-md max-md:w-xl max-sm:w-full bg-black/10 backdrop-blur-2xl text-white "
            }
          >
            <Command className={"w-full bg-black/5 backdrop-blur-2xl"}>
              <CommandInput
                className={" bg-black/10 backdrop-blur-2xl  text-white "}
                placeholder="Search framework..."
              />
              <CommandList className={"w-full"}>
                <CommandEmpty>No framework found.</CommandEmpty>
                <CommandGroup className={"w-full"}>
                  {data?.map((item) => (
                    <CommandItem
                      className={"text-white w-full"}
                      key={item.name}
                      value={item.name}
                      onSelect={() => handleSelect(item._id, item.name)}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          value === item.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {item.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
      {/* 
      <Button
        className={
          "bg-green-700 cursor-pointer w-36 text-white hover:bg-green-800"
        }
      >
        Start
      </Button> */}
    </div>
  );
};

export default Sprints;
