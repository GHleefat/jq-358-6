import { colorPresets, getColorName, getColorCode } from "@/utils/colors";
import { useCanvasStore } from "@/store/useCanvasStore";
import { Eraser, Paintbrush } from "lucide-react";

const ColorPalette = () => {
  const { currentColor, tool, setCurrentColor, setTool } = useCanvasStore();

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col h-full">
      <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-pink-400"></span>
        颜色面板
      </h2>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-12 h-12 rounded-xl shadow-md border-2 border-white"
            style={{ backgroundColor: currentColor }}
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800">
              {getColorName(currentColor)}
            </p>
            <p className="text-xs text-gray-500">
              {currentColor.toUpperCase()}
            </p>
          </div>
        </div>
        <input
          type="color"
          value={currentColor}
          onChange={(e) => setCurrentColor(e.target.value)}
          className="w-full h-8 rounded-lg cursor-pointer border border-gray-200"
        />
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTool("brush")}
          className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 ${
            tool === "brush"
              ? "bg-pink-500 text-white shadow-md scale-105"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <Paintbrush size={16} />
          <span className="text-sm font-medium">画笔</span>
        </button>
        <button
          onClick={() => setTool("eraser")}
          className={`flex-1 py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 ${
            tool === "eraser"
              ? "bg-pink-500 text-white shadow-md scale-105"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <Eraser size={16} />
          <span className="text-sm font-medium">橡皮</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <p className="text-xs text-gray-500 mb-2 font-medium">预设色盘</p>
        <div className="grid grid-cols-4 gap-2">
          {colorPresets.map((color) => (
            <button
              key={color.hex}
              onClick={() => setCurrentColor(color.hex)}
              className={`aspect-square rounded-lg transition-all duration-200 hover:scale-110 hover:shadow-md relative group ${
                currentColor.toLowerCase() === color.hex.toLowerCase()
                  ? "ring-2 ring-pink-500 ring-offset-2 scale-110"
                  : ""
              }`}
              style={{ backgroundColor: color.hex }}
              title={`${color.name} [${color.code}]`}
            >
              <div className="absolute inset-0 rounded-lg bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
              {currentColor.toLowerCase() === color.hex.toLowerCase() && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">
          点击颜色快速选色，支持自定义
        </p>
      </div>
    </div>
  );
};

export default ColorPalette;
