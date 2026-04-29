"use client";

import { ShapePicker } from "@/components/editor/shape-picker/shape-picker";
import { Editor } from "@/components/editor/editor";

export default function Home() {
  return (
    <div className="h-full w-full">
      <div className="relative bg-slate-100 p-10 min-h-screen flex justify-center">
        <div className="fixed top-4 left-4">
          <ShapePicker />
        </div>
        <Editor />
      </div>
    </div>
  );
}
