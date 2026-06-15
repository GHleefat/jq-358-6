import { useEffect, useState } from "react";
import Toolbar from "@/components/Toolbar";
import ColorPalette from "@/components/ColorPalette";
import PixelCanvas from "@/components/PixelCanvas";
import StatsPanel from "@/components/StatsPanel";
import { useCanvasStore } from "@/store/useCanvasStore";
import { Palette, BarChart3 } from "lucide-react";

type MobileTab = "colors" | "stats";

export default function Home() {
  const { undo, redo } = useCanvasStore();
  const [mobileTab, setMobileTab] = useState<MobileTab>("colors");
  const [showMobilePanel, setShowMobilePanel] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-pink-50 via-orange-50 to-pink-50">
      <Toolbar />

      <div className="flex-1 flex overflow-hidden relative">
        <div className="w-56 p-3 flex-shrink-0 hidden md:block">
          <ColorPalette />
        </div>

        <div className="flex-1 min-w-0 relative pb-20 md:pb-0">
          <PixelCanvas />
        </div>

        <div className="w-64 p-3 flex-shrink-0 hidden lg:block">
          <StatsPanel />
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40">
        <div className="flex bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg">
          <button
            onClick={() => setShowMobilePanel(!showMobilePanel)}
            className="px-4 py-2 flex items-center justify-center border-r border-gray-100"
          >
            <div
              className={`w-6 h-1 rounded-full bg-gray-300 transition-transform ${showMobilePanel ? "" : "rotate-45"}`}
            />
          </button>
          <button
            onClick={() => {
              setMobileTab("colors");
              setShowMobilePanel(true);
            }}
            className={`flex-1 py-3 flex items-center justify-center gap-2 transition-colors ${
              mobileTab === "colors" && showMobilePanel
                ? "text-pink-500 bg-pink-50"
                : "text-gray-500"
            }`}
          >
            <Palette size={18} />
            <span className="text-sm font-medium">颜色</span>
          </button>
          <button
            onClick={() => {
              setMobileTab("stats");
              setShowMobilePanel(true);
            }}
            className={`flex-1 py-3 flex items-center justify-center gap-2 transition-colors ${
              mobileTab === "stats" && showMobilePanel
                ? "text-pink-500 bg-pink-50"
                : "text-gray-500"
            }`}
          >
            <BarChart3 size={18} />
            <span className="text-sm font-medium">统计</span>
          </button>
        </div>

        {showMobilePanel && (
          <div className="bg-white border-t border-gray-100 h-64 overflow-auto animate-fade-in">
            {mobileTab === "colors" ? <ColorPalette /> : <StatsPanel />}
          </div>
        )}
      </div>
    </div>
  );
}
