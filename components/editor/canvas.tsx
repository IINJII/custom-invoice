import * as React from "react";
import { ContainerBox } from "./shape-picker/shapes/container-box";
import { ResizableWrapper } from "./resizable/resizable-wrapper";

interface CanvasProps {
  children: React.ReactNode;
}

export const Canvas = (props: CanvasProps) => {
  const { children } = props;

  return (
    // The actual A4 Paper
    <div
      id="invoice-paper"
      className="relative bg-white shadow-2xl w-[210mm] h-[297mm] overflow-hidden border border-gray-200"
    >
      {/* Snapping Grid Overlay (Optional) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[grid:20px_20px]" />
      {children}
    </div>
  );
};
