export interface ColorPreset {
  name: string;
  hex: string;
  code: string;
}

export interface ColorStat {
  color: string;
  name: string;
  code: string;
  count: number;
}

export type Tool = "brush" | "eraser";

export interface CanvasState {
  width: number;
  height: number;
  pixels: (string | null)[][];
  currentColor: string;
  tool: Tool;
  zoom: number;
}

export interface AISuggestion {
  id: string;
  message: string;
  color: string;
  x: number;
  y: number;
}

export interface PatternPreset {
  keywords: string[];
  name: string;
  pattern: (number | string)[][];
  colorMap: Record<number | string, string>;
  size: number;
}
