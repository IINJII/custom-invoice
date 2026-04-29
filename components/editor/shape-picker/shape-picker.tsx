"use client";

import { MousePointer2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { AVAILABLE_SHAPES } from "@/constants/shapes";
import { useEditorStore } from "@/store/use-editor-store";

export const ShapePicker = () => {
  const { addElement } = useEditorStore();

  return (
    <div className="fixed top-4 left-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2">
            <MousePointer2 className="h-4 w-4" />
            Add Element
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid grid-cols-1 gap-1">
            <p className="text-xs font-medium text-muted-foreground px-2 py-1.5">
              Shapes & Elements
            </p>
            {AVAILABLE_SHAPES.map((shape) => (
              <button
                key={shape.type}
                className="flex items-center gap-3 w-full p-2 text-left rounded-md hover:bg-slate-100 hover:cursor-pointer transition-colors group"
                onClick={() => {
                  addElement("box");
                }}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-md border bg-white group-hover:border-blue-500 group-hover:text-blue-500">
                  <shape.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">
                    {shape.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {shape.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
