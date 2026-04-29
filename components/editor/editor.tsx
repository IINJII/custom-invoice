import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Canvas } from "./canvas";
import { useEditorStore } from "@/store/use-editor-store";
import { ResizableWrapper } from "./resizable/resizable-wrapper";
import { ContainerBox } from "./shape-picker/shapes/container-box";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import { DraggableWrapper } from "./draggable/draggable-wrapper";

export const Editor = () => {
  const { elements, updateElementPosition } = useEditorStore();
  // Sensors prevent drag from starting on a simple click
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    const element = elements.find((one) => one.id === active.id);

    if (element) {
      // Calculate new position by adding the drag delta to current coordinates
      updateElementPosition(
        active.id as string,
        element.x + delta.x,
        element.y + delta.y,
      );
    }
  };

  return (
    <DndContext
      sensors={sensors}
      modifiers={[restrictToParentElement]}
      onDragEnd={handleDragEnd}
    >
      <Canvas>
        {elements.map((element) => {
          return (
            <DraggableWrapper element={element} key={element.id}>
              <ResizableWrapper element={element}>
                <ContainerBox
                  // position={{ x: element.x, y: element.y }}
                  size={{
                    height: element.height,
                    width: element.width,
                  }}
                />
              </ResizableWrapper>
            </DraggableWrapper>
          );
        })}
      </Canvas>
    </DndContext>
  );
};
