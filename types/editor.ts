export type ElementType = "box" | "table" | "text" | "line";

export interface InvoiceElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string; // For text fields
  tableData?: any[][]; // For tables
}

export interface EditorState {
  elements: InvoiceElement[];
  selectedId: string | null;

  // Actions
  addElement: (type: ElementType) => void;
  removeElement: (id: string) => void;
  updateElementPosition: (id: string, x: number, y: number) => void;
  updateElementSize: (id: string, width: number, height: number) => void;
  setSelectedId: (id: string | null) => void;
}
