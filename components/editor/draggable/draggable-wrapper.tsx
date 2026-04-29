import { useEditorStore } from "@/store/use-editor-store";
import { InvoiceElement } from "@/types/editor";
import { useDraggable } from "@dnd-kit/core";

interface DraggableWrapperProps {
  element: InvoiceElement;
  children: React.ReactNode;
}

export const DraggableWrapper = (props: DraggableWrapperProps) => {
  const { element, children } = props;
  const { selectedId } = useEditorStore();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: element.id,
  });

  const style = {
    // Combine the base position from store with the active drag transform
    transform: transform
      ? `translate3d(${element.x + transform.x}px, ${element.y + transform.y}px, 0)`
      : `translate3d(${element.x}px, ${element.y}px, 0)`,
    position: "absolute" as const,
    top: 0,
    left: 0,
    zIndex: selectedId === element.id ? 50 : 10,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {children}
    </div>
  );
};
