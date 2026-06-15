import { create } from "zustand";
import type { Tool, ColorStat, AISuggestion } from "@/types";
import {
  colorPresets,
  defaultColor,
  getColorName,
  getColorCode,
} from "@/utils/colors";
import {
  aiPatterns,
  generatePattern,
  generateSuggestion,
} from "@/utils/aiPatterns";

interface HistoryEntry {
  pixels: (string | null)[][];
}

interface CanvasStore {
  width: number;
  height: number;
  pixels: (string | null)[][];
  currentColor: string;
  tool: Tool;
  zoom: number;
  history: HistoryEntry[];
  historyIndex: number;
  aiSuggestion: AISuggestion | null;
  aiGeneratedName: string | null;
  isGenerating: boolean;

  setWidth: (width: number) => void;
  setHeight: (height: number) => void;
  setPixel: (x: number, y: number, color: string | null) => void;
  setCurrentColor: (color: string) => void;
  setTool: (tool: Tool) => void;
  setZoom: (zoom: number) => void;
  clearCanvas: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  getColorStats: () => ColorStat[];
  getTotalBeans: () => number;
  saveToHistory: () => void;
  generateAIPattern: (keyword: string) => boolean;
  regenerateAIPattern: () => boolean;
  setAISuggestion: (suggestion: AISuggestion | null) => void;
  acceptAISuggestion: () => void;
  tryGenerateSuggestion: () => void;
}

const createEmptyPixels = (
  width: number,
  height: number,
): (string | null)[][] => {
  return Array.from({ length: height }, () => Array(width).fill(null));
};

const createHeartPattern = (): (string | null)[][] => {
  const size = 16;
  const pixels = createEmptyPixels(size, size);
  const heart = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ];
  const pink = "#FF8FAB";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (heart[y][x]) {
        pixels[y][x] = pink;
      }
    }
  }
  return pixels;
};

const resizePixels = (
  pixels: (string | null)[][],
  newWidth: number,
  newHeight: number,
): (string | null)[][] => {
  const newPixels = createEmptyPixels(newWidth, newHeight);
  const minWidth = Math.min(pixels[0]?.length || 0, newWidth);
  const minHeight = Math.min(pixels.length, newHeight);
  for (let y = 0; y < minHeight; y++) {
    for (let x = 0; x < minWidth; x++) {
      newPixels[y][x] = pixels[y][x];
    }
  }
  return newPixels;
};

const initialPixels = createHeartPattern();

let lastAIKeyword = "";

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  width: 16,
  height: 16,
  pixels: initialPixels,
  currentColor: "#FF8FAB",
  tool: "brush",
  zoom: 22,
  history: [{ pixels: initialPixels.map((row) => [...row]) }],
  historyIndex: 0,
  aiSuggestion: null,
  aiGeneratedName: null,
  isGenerating: false,

  setWidth: (width: number) => {
    const { height, pixels } = get();
    const resized = resizePixels(pixels, width, height);
    set({ width, pixels: resized });
    get().saveToHistory();
  },

  setHeight: (height: number) => {
    const { width, pixels } = get();
    const resized = resizePixels(pixels, width, height);
    set({ height, pixels: resized });
    get().saveToHistory();
  },

  setPixel: (x: number, y: number, color: string | null) => {
    const { pixels, width, height } = get();
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    if (pixels[y][x] === color) return;

    const newPixels = pixels.map((row) => [...row]);
    newPixels[y][x] = color;
    set({ pixels: newPixels });
  },

  setCurrentColor: (color: string) =>
    set({ currentColor: color, tool: "brush" }),

  setTool: (tool: Tool) => set({ tool }),

  setZoom: (zoom: number) => set({ zoom: Math.max(4, Math.min(60, zoom)) }),

  clearCanvas: () => {
    const { width, height } = get();
    const empty = createEmptyPixels(width, height);
    set({ pixels: empty });
    get().saveToHistory();
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      set({
        pixels: history[newIndex].pixels.map((row) => [...row]),
        historyIndex: newIndex,
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      set({
        pixels: history[newIndex].pixels.map((row) => [...row]),
        historyIndex: newIndex,
      });
    }
  },

  canUndo: () => get().historyIndex > 0,

  canRedo: () => {
    const { history, historyIndex } = get();
    return historyIndex < history.length - 1;
  },

  getColorStats: (): ColorStat[] => {
    const { pixels } = get();
    const colorMap = new Map<string, number>();

    for (const row of pixels) {
      for (const pixel of row) {
        if (pixel) {
          colorMap.set(pixel, (colorMap.get(pixel) || 0) + 1);
        }
      }
    }

    const stats: ColorStat[] = [];
    for (const [color, count] of colorMap) {
      const preset = colorPresets.find(
        (c) => c.hex.toLowerCase() === color.toLowerCase(),
      );
      stats.push({
        color,
        name: preset?.name || "自定义",
        code: preset?.code || "---",
        count,
      });
    }

    stats.sort((a, b) => b.count - a.count);
    return stats;
  },

  getTotalBeans: () => {
    const { pixels } = get();
    let count = 0;
    for (const row of pixels) {
      for (const pixel of row) {
        if (pixel) count++;
      }
    }
    return count;
  },

  saveToHistory: () => {
    const { pixels, history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ pixels: pixels.map((row) => [...row]) });
    if (newHistory.length > 50) {
      newHistory.shift();
    }
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  generateAIPattern: (keyword: string) => {
    lastAIKeyword = keyword;
    const result = generatePattern(keyword);
    if (result) {
      set({
        isGenerating: true,
        aiSuggestion: null,
      });
      setTimeout(() => {
        set({
          width: result.width,
          height: result.height,
          pixels: result.pixels,
          aiGeneratedName: result.name,
          isGenerating: false,
        });
        get().saveToHistory();
      }, 800);
      return true;
    }
    return false;
  },

  regenerateAIPattern: () => {
    if (lastAIKeyword) {
      return get().generateAIPattern(lastAIKeyword);
    }
    return false;
  },

  setAISuggestion: (suggestion: AISuggestion | null) => {
    set({ aiSuggestion: suggestion });
  },

  acceptAISuggestion: () => {
    const { aiSuggestion, setPixel, saveToHistory } = get();
    if (aiSuggestion) {
      setPixel(aiSuggestion.x, aiSuggestion.y, aiSuggestion.color);
      saveToHistory();
      set({ aiSuggestion: null });
    }
  },

  tryGenerateSuggestion: () => {
    const { pixels, aiSuggestion } = get();
    if (aiSuggestion) return;

    const suggestion = generateSuggestion(pixels);
    if (suggestion) {
      set({
        aiSuggestion: {
          id: Date.now().toString(),
          message: suggestion.message,
          color: suggestion.color,
          x: suggestion.x,
          y: suggestion.y,
        },
      });
    }
  },
}));
