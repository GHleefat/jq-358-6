import { useEffect, useRef } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";
import { Sparkles, X, Check } from "lucide-react";

export default function AISuggestion() {
  const {
    aiSuggestion,
    acceptAISuggestion,
    setAISuggestion,
    zoom,
  } = useCanvasStore();
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (aiSuggestion) {
      const timer = setTimeout(() => {
        setAISuggestion(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [aiSuggestion, setAISuggestion]);

  if (!aiSuggestion) return null;

  const pixelSize = zoom;
  const gridLineWidth = 1;
  const suggestionX = aiSuggestion.x * pixelSize + gridLineWidth / 2;
  const suggestionY = aiSuggestion.y * pixelSize + gridLineWidth / 2;

  return (
    <>
      <div
        className="absolute pointer-events-none z-20 animate-pulse"
        style={{
          left: suggestionX,
          top: suggestionY,
          width: pixelSize,
          height: pixelSize,
        }}
      >
        <div
          className="w-full h-full rounded-lg border-2 border-dashed animate-spin-slow"
          style={{
            borderColor: aiSuggestion.color,
            boxShadow: `0 0 20px ${aiSuggestion.color}66`,
          }}
        />
      </div>

      <div
        ref={bubbleRef}
        className="absolute z-30 animate-float-in"
        style={{
          left: Math.max(10, suggestionX + pixelSize + 8),
          top: Math.max(10, suggestionY - 20),
        }}
      >
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-3 min-w-[200px]">
          <div className="flex items-start gap-2 mb-2">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-0.5">AI 小建议</p>
              <p className="text-sm font-medium text-gray-700">
                {aiSuggestion.message}
              </p>
            </div>
            <button
              onClick={() => setAISuggestion(null)}
              className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100">
            <div
              className="w-8 h-8 rounded-lg border-2 border-gray-200 flex-shrink-0"
              style={{ backgroundColor: aiSuggestion.color }}
            />
            <span className="text-xs text-gray-500 flex-1">
              位置 ({aiSuggestion.x}, {aiSuggestion.y})
            </span>
          </div>

          <div className="flex gap-2 mt-3">
            <button
              onClick={acceptAISuggestion}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium hover:shadow-md hover:scale-105 transition-all"
            >
              <Check size={16} />
              接受
            </button>
            <button
              onClick={() => setAISuggestion(null)}
              className="flex-1 px-3 py-2 rounded-xl bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              不用了
            </button>
          </div>
        </div>

        <div
          className="absolute w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-white border-b-8 border-b-transparent -left-2"
          style={{ top: 16 }}
        />
      </div>
    </>
  );
}
