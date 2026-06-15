import { useRef, useEffect, useCallback } from "react";
import { useCanvasStore } from "@/store/useCanvasStore";
import AISuggestion from "@/components/AISuggestion";

const PixelCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDrawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const {
    width,
    height,
    pixels,
    currentColor,
    tool,
    zoom,
    setPixel,
    saveToHistory,
    tryGenerateSuggestion,
    isGenerating,
  } = useCanvasStore();

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixelSize = zoom;
    const totalPixel = pixelSize;
    const gridLineWidth = 1;

    const canvasWidth = width * totalPixel + gridLineWidth;
    const canvasHeight = height * totalPixel + gridLineWidth;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    ctx.fillStyle = "#F5F5F5";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const px = x * totalPixel + gridLineWidth / 2;
        const py = y * totalPixel + gridLineWidth / 2;

        const isCheckerboard = (x + y) % 2 === 0;
        if (!pixels[y][x]) {
          ctx.fillStyle = isCheckerboard ? "#EEEEEE" : "#FAFAFA";
          ctx.fillRect(px, py, pixelSize, pixelSize);
        }
      }
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const color = pixels[y][x];
        if (!color) continue;

        const px = x * totalPixel + gridLineWidth / 2;
        const py = y * totalPixel + gridLineWidth / 2;
        const size = pixelSize - 1;

        ctx.fillStyle = color;
        ctx.beginPath();
        const radius = Math.min(4, pixelSize / 4);
        ctx.roundRect(px + 0.5, py + 0.5, size - 1, size - 1, radius);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.beginPath();
        ctx.arc(
          px + pixelSize * 0.35,
          py + pixelSize * 0.32,
          pixelSize * 0.18,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
        ctx.beginPath();
        ctx.ellipse(
          px + pixelSize * 0.5,
          py + pixelSize * 0.75,
          pixelSize * 0.25,
          pixelSize * 0.1,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }

    ctx.strokeStyle = "#D0D0D0";
    ctx.lineWidth = gridLineWidth;
    for (let x = 0; x <= width; x++) {
      ctx.beginPath();
      ctx.moveTo(x * totalPixel + gridLineWidth / 2, 0);
      ctx.lineTo(x * totalPixel + gridLineWidth / 2, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * totalPixel + gridLineWidth / 2);
      ctx.lineTo(canvasWidth, y * totalPixel + gridLineWidth / 2);
      ctx.stroke();
    }

    if (width >= 16 || height >= 16) {
      ctx.strokeStyle = "#B0B0B0";
      ctx.lineWidth = 2;
      for (let x = 0; x <= width; x += 8) {
        ctx.beginPath();
        ctx.moveTo(x * totalPixel + gridLineWidth / 2, 0);
        ctx.lineTo(x * totalPixel + gridLineWidth / 2, canvasHeight);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += 8) {
        ctx.beginPath();
        ctx.moveTo(0, y * totalPixel + gridLineWidth / 2);
        ctx.lineTo(canvasWidth, y * totalPixel + gridLineWidth / 2);
        ctx.stroke();
      }
    }
  }, [width, height, pixels, zoom]);

  useEffect(() => {
    draw();
  }, [draw]);

  const getPixelCoords = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;

    if ("touches" in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = Math.floor((clientX - rect.left) / zoom);
    const y = Math.floor((clientY - rect.top) / zoom);

    if (x < 0 || x >= width || y < 0 || y >= height) return null;
    return { x, y };
  };

  const drawLine = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    color: string | null,
  ) => {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;

    let x = x0;
    let y = y0;

    while (true) {
      setPixel(x, y, color);
      if (x === x1 && y === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x += sx;
      }
      if (e2 < dx) {
        err += dx;
        y += sy;
      }
    }
  };

  const handleStart = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    e.preventDefault();
    const coords = getPixelCoords(e);
    if (!coords) return;

    isDrawing.current = true;
    lastPos.current = coords;

    const color = tool === "eraser" ? null : currentColor;
    setPixel(coords.x, coords.y, color);
  };

  const handleMove = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    if (!isDrawing.current) return;
    e.preventDefault();

    const coords = getPixelCoords(e);
    if (!coords || !lastPos.current) return;

    const color = tool === "eraser" ? null : currentColor;
    drawLine(lastPos.current.x, lastPos.current.y, coords.x, coords.y, color);
    lastPos.current = coords;
  };

  const handleEnd = () => {
    if (isDrawing.current) {
      isDrawing.current = false;
      lastPos.current = null;
      saveToHistory();
      tryGenerateSuggestion();
    }
  };

  useEffect(() => {
    const handleGlobalEnd = () => {
      if (isDrawing.current) {
        isDrawing.current = false;
        lastPos.current = null;
        saveToHistory();
      }
    };

    window.addEventListener("mouseup", handleGlobalEnd);
    window.addEventListener("touchend", handleGlobalEnd);
    window.addEventListener("touchcancel", handleGlobalEnd);

    return () => {
      window.removeEventListener("mouseup", handleGlobalEnd);
      window.removeEventListener("touchend", handleGlobalEnd);
      window.removeEventListener("touchcancel", handleGlobalEnd);
    };
  }, [saveToHistory]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center w-full h-full overflow-auto p-4"
      style={{
        background: "linear-gradient(135deg, #FFF5F0 0%, #FFE4EC 100%)",
      }}
    >
      <div className="relative shadow-2xl rounded-xl overflow-hidden border-4 border-white">
        {isGenerating && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-40 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm font-medium text-purple-600 animate-pulse">
                AI 正在生成图案...
              </p>
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="cursor-crosshair touch-none"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />
        <AISuggestion />
      </div>
    </div>
  );
};

export default PixelCanvas;
