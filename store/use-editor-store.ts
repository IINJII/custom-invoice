import { EditorState, InvoiceElement } from "@/types/editor";
import { create } from "zustand";

export const useEditorStore = create<EditorState>((set) => ({
  elements: [],
  selectedId: null,

  setSelectedId: (id) => set({ selectedId: id }),

  addElement: (type) =>
    set((state) => {
      const newElement: InvoiceElement = {
        id: crypto.randomUUID(),
        type,
        x: 100, // Default center-ish
        y: 100,
        width: type === "table" ? 400 : 150,
        height: type === "table" ? 200 : 60,
        content: type === "text" ? "Double click to edit" : "",
      };
      return {
        elements: [...state.elements, newElement],
        selectedId: newElement.id,
      };
    }),

  removeElement: (id) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),

  updateElementPosition: (id, x, y) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, x, y } : el,
      ),
    })),

  updateElementSize: (id, width, height) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, width, height } : el,
      ),
    })),
}));
