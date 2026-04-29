"use client";

import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@/constants/canvas";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/store/use-editor-store";
import { InvoiceElement } from "@/types/editor";
import { SyntheticEvent } from "react";
import { Resizable, ResizeCallbackData } from "react-resizable";

interface ResizableWrapperProps {
  children: React.ReactNode;
  element: InvoiceElement;
}

export const ResizableWrapper = (props: ResizableWrapperProps) => {
  const { children, element } = props;
  const { selectedId, setSelectedId, updateElementSize } = useEditorStore();

  return (
    <Resizable
      width={element.width}
      height={element.height}
      maxConstraints={[CANVAS_WIDTH, CANVAS_HEIGHT]}
      onResize={(_, data) => {
        updateElementSize(element.id, data.size.width, data.size.height);
      }}
      // This ensures we only resize from the bottom-right
      handle={
        selectedId === element.id ? (
          <div
            className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-50 flex items-center justify-center" // This prevents dnd-kit from seeing the click when resizing
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {/* Small visual dot or icon for the handle */}
            <div className="w-2 h-2 bg-blue-500 rounded-sm" />
          </div>
        ) : (
          <div></div>
        )
      }
    >
      <div
        style={{ width: element.width, height: element.height }}
        className={cn(
          "relative border",
          selectedId === element.id ? "border-blue-500" : "border-black",
        )}
        onClick={() => {
          setSelectedId(element.id);
        }}
      >
        {children}
      </div>
    </Resizable>
  );
};
