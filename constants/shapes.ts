import { Minus, Square, TableIcon, Type } from "lucide-react";

export const AVAILABLE_SHAPES = [
  {
    type: "box",
    label: "Container Box",
    icon: Square,
    description: "A simple border or background box.",
  },
  {
    type: "table",
    label: "Invoice Table",
    icon: TableIcon,
    description: "Itemized list with headers.",
  },
  {
    type: "text",
    label: "Text Area",
    icon: Type,
    description: "A block of text or notes.",
  },
  {
    type: "line",
    label: "Dotted Line",
    icon: Minus,
    description: "Perfect for signature fields.",
  },
] as const;
