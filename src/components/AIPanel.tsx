import { useState, useRef, useEffect } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";
import { Wand2, RefreshCw, Sparkles, X } from "lucide-react";

const quickPrompts = [
  "抱西瓜的仓鼠",
  "可爱小猫",
  "萌系兔子",
  "可爱恐龙",
  "蘑菇小屋",
  "闪亮星星",
];

export default function AIPanel() {
  const [inputValue, setInputValue] = useState("");
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { generateAIPattern, regenerateAIPattern, isGenerating, aiGeneratedName } =
    useCanvasStore();

  const handleGenerate = () => {
    if (!inputValue.trim()) {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
      return;
    }
    const success = generateAIPattern(inputValue.trim());
    if (!success) {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleGenerate();
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
    generateAIPattern(prompt);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="text-sm font-semibold text-gray-700 hidden sm:block">
          AI 出图纸
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div
          className={`relative flex items-center bg-gray-50 rounded-xl border-2 transition-all ${
            showError
              ? "border-red-300 animate-shake"
              : "border-transparent focus-within:border-purple-300"
          }`}
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="描述你想要的图案..."
            className="w-40 md:w-56 px-3 py-2 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
          {inputValue && (
            <button
              onClick={() => setInputValue("")}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={14} />
            </button>
          )}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-3 py-1.5 mr-1 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium hover:shadow-md hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isGenerating ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Wand2 size={16} />
            )}
            <span className="hidden md:inline">生成</span>
          </button>
        </div>

        {aiGeneratedName && (
          <button
            onClick={regenerateAIPattern}
            disabled={isGenerating}
            className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            title="换一张"
          >
            <RefreshCw
              size={18}
              className={isGenerating ? "animate-spin" : ""}
            />
          </button>
        )}
      </div>

      <div className="hidden lg:flex items-center gap-1.5">
        {quickPrompts.slice(0, 3).map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleQuickPrompt(prompt)}
            disabled={isGenerating}
            className="px-2.5 py-1.5 rounded-lg bg-gray-50 hover:bg-purple-50 text-xs text-gray-500 hover:text-purple-600 transition-colors whitespace-nowrap disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {aiGeneratedName && !isGenerating && (
        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 text-purple-600">
          <Sparkles size={14} />
          <span className="text-xs font-medium">{aiGeneratedName}</span>
        </div>
      )}
    </div>
  );
}
