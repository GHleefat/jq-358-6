import { useState } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";
import { exportPNG, exportPDF } from "@/utils/export";
import AIPanel from "@/components/AIPanel";
import {
  Undo2,
  Redo2,
  Trash2,
  Download,
  ZoomIn,
  ZoomOut,
  Grid3X3,
  Image,
  FileText,
  ChevronDown,
} from "lucide-react";

const Toolbar = () => {
  const {
    width,
    height,
    zoom,
    setWidth,
    setHeight,
    setZoom,
    clearCanvas,
    undo,
    redo,
    canUndo,
    canRedo,
    pixels,
    getColorStats,
    getTotalBeans,
  } = useCanvasStore();

  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showSizeMenu, setShowSizeMenu] = useState(false);

  const handleExportPNG = () => {
    exportPNG(pixels, "拼豆图案.png");
    setShowExportMenu(false);
  };

  const handleExportPDF = () => {
    const stats = getColorStats();
    const total = getTotalBeans();
    exportPDF(pixels, stats, total, "拼豆图纸.pdf");
    setShowExportMenu(false);
  };

  const sizePresets = [
    { w: 8, h: 8, label: "8×8 迷你" },
    { w: 16, h: 16, label: "16×16 小" },
    { w: 24, h: 24, label: "24×24 中" },
    { w: 32, h: 32, label: "32×32 大" },
    { w: 48, h: 48, label: "48×48 特大" },
    { w: 64, h: 64, label: "64×64 超大" },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 px-4 py-2.5 relative z-50">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 mr-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-pink-400 to-orange-300 flex items-center justify-center">
              <Grid3X3 size={18} className="text-white" />
            </div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
              拼豆设计器
            </h1>
          </div>

          <div className="h-6 w-px bg-gray-200 mx-1" />

          <AIPanel />

          <div className="h-6 w-px bg-gray-200 mx-1 hidden xl:block" />

          <div className="relative">
            <button
              onClick={() => setShowSizeMenu(!showSizeMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-sm text-gray-700"
            >
              <Grid3X3 size={14} />
              <span className="font-medium">
                {width}×{height}
              </span>
              <ChevronDown size={14} />
            </button>

            {showSizeMenu && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 min-w-[140px]">
                {sizePresets.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => {
                      setWidth(size.w);
                      setHeight(size.h);
                      setShowSizeMenu(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-sm hover:bg-pink-50 transition-colors ${
                      width === size.w && height === size.h
                        ? "text-pink-600 bg-pink-50 font-medium"
                        : "text-gray-700"
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
                <div className="border-t border-gray-100 my-1" />
                <div className="px-3 py-2">
                  <label className="text-xs text-gray-500 mb-1 block">
                    自定义宽度
                  </label>
                  <input
                    type="range"
                    min="8"
                    max="64"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full accent-pink-500"
                  />
                  <label className="text-xs text-gray-500 mb-1 mt-2 block">
                    自定义高度
                  </label>
                  <input
                    type="range"
                    min="8"
                    max="64"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full accent-pink-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 bg-gray-50 rounded-xl px-2 py-1">
            <button
              onClick={() => setZoom(zoom - 4)}
              className="p-1 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
              title="缩小"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-xs font-medium text-gray-600 w-10 text-center">
              {Math.round(zoom * 5)}%
            </span>
            <button
              onClick={() => setZoom(zoom + 4)}
              className="p-1 rounded-lg hover:bg-gray-200 text-gray-600 transition-colors"
              title="放大"
            >
              <ZoomIn size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-gray-50 rounded-xl p-1">
            <button
              onClick={undo}
              disabled={!canUndo()}
              className="p-2 rounded-lg hover:bg-white text-gray-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              title="撤销 (Ctrl+Z)"
            >
              <Undo2 size={18} />
            </button>
            <button
              onClick={redo}
              disabled={!canRedo()}
              className="p-2 rounded-lg hover:bg-white text-gray-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              title="重做 (Ctrl+Y)"
            >
              <Redo2 size={18} />
            </button>
          </div>

          <button
            onClick={clearCanvas}
            className="p-2 rounded-xl hover:bg-red-50 text-gray-600 hover:text-red-500 transition-colors"
            title="清空画布"
          >
            <Trash2 size={18} />
          </button>

          <div className="h-6 w-px bg-gray-200 mx-1" />

          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-orange-400 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition-all"
            >
              <Download size={18} />
              <span>导出</span>
              <ChevronDown size={16} />
            </button>

            {showExportMenu && (
              <div className="absolute top-full right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 min-w-[160px]">
                <button
                  onClick={handleExportPNG}
                  className="w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Image size={16} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      PNG 图片
                    </p>
                    <p className="text-xs text-gray-500">透明背景图片</p>
                  </div>
                </button>
                <button
                  onClick={handleExportPDF}
                  className="w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                    <FileText size={16} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      PDF 图纸
                    </p>
                    <p className="text-xs text-gray-500">带颜色对照表</p>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
