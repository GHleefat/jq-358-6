import { useCanvasStore } from "@/store/useCanvasStore";
import { Palette, Sparkles } from "lucide-react";

const StatsPanel = () => {
  const { getColorStats, getTotalBeans, setCurrentColor, setTool } =
    useCanvasStore();
  const stats = getColorStats();
  const totalBeans = getTotalBeans();

  const handleColorClick = (color: string) => {
    setCurrentColor(color);
    setTool("brush");
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col h-full">
      <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
        豆子统计
      </h2>

      <div className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center">
            <Sparkles className="text-orange-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-600">总豆子数</p>
            <p className="text-2xl font-bold text-gray-800">{totalBeans}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Palette size={16} className="text-gray-400" />
        <span className="text-sm font-medium text-gray-600">
          使用了 {stats.length} 种颜色
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {stats.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-50 flex items-center justify-center">
              <Palette size={28} className="text-gray-300" />
            </div>
            <p className="text-sm text-gray-400">还没有开始创作</p>
            <p className="text-xs text-gray-300 mt-1">在画布上点击填色吧</p>
          </div>
        ) : (
          stats.map((stat, index) => (
            <button
              key={`${stat.color}-${index}`}
              onClick={() => handleColorClick(stat.color)}
              className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
            >
              <div
                className="w-10 h-10 rounded-lg shadow-sm border-2 border-white flex-shrink-0 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: stat.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800 truncate">
                    {stat.name}
                  </span>
                  <span className="text-sm font-bold text-gray-700 ml-2">
                    {stat.count}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{stat.code}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${totalBeans > 0 ? (stat.count / totalBeans) * 100 : 0}%`,
                        backgroundColor: stat.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">点击颜色快速选取</p>
      </div>
    </div>
  );
};

export default StatsPanel;
