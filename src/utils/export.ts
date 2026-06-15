import { jsPDF } from "jspdf";
import type { ColorStat } from "@/types";
import { getColorCode } from "@/utils/colors";

const PIXEL_SIZE = 28;
const PIXEL_GAP = 2;

const getContrastColor = (hexColor: string): string => {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#1A1A1A" : "#FFFFFF";
};

export const renderCanvasToImage = (
  pixels: (string | null)[][],
  showGrid: boolean = false,
  showCode: boolean = false,
): HTMLCanvasElement => {
  const height = pixels.length;
  const width = pixels[0]?.length || 0;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;

  const totalPixel = PIXEL_SIZE + PIXEL_GAP;
  canvas.width = width * totalPixel + PIXEL_GAP;
  canvas.height = height * totalPixel + PIXEL_GAP;

  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x * totalPixel + PIXEL_GAP;
      const py = y * totalPixel + PIXEL_GAP;

      if (pixels[y][x]) {
        const color = pixels[y][x]!;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(px, py, PIXEL_SIZE, PIXEL_SIZE, 4);
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.beginPath();
        ctx.arc(
          px + PIXEL_SIZE * 0.35,
          py + PIXEL_SIZE * 0.35,
          PIXEL_SIZE * 0.2,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        if (showCode) {
          const code = getColorCode(color);
          if (code !== "---") {
            ctx.fillStyle = getContrastColor(color);
            ctx.font = "bold 8px Arial, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(code, px + PIXEL_SIZE / 2, py + PIXEL_SIZE / 2 + 4);
          }
        }
      } else if (showGrid) {
        ctx.strokeStyle = "#E0E0E0";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 0.5, py + 0.5, PIXEL_SIZE - 1, PIXEL_SIZE - 1);
      }
    }
  }

  return canvas;
};

export const exportPNG = (
  pixels: (string | null)[][],
  filename: string = "拼豆图案.png",
) => {
  const canvas = renderCanvasToImage(pixels, true, true);
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
};

export const exportPDF = (
  pixels: (string | null)[][],
  stats: ColorStat[],
  totalBeans: number,
  filename: string = "拼豆图纸.pdf",
) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("拼豆制作图纸", pageWidth / 2, margin + 10, { align: "center" });

  const patternCanvas = renderCanvasToImage(pixels, true, true);
  const imgData = patternCanvas.toDataURL("image/png");

  const maxPatternWidth = pageWidth - margin * 2;
  const maxPatternHeight = 100;
  const imgWidth = patternCanvas.width;
  const imgHeight = patternCanvas.height;
  const scale = Math.min(
    (maxPatternWidth / imgWidth) * 3.78,
    (maxPatternHeight / imgHeight) * 3.78,
  );
  const displayWidth = (imgWidth * scale) / 3.78;
  const displayHeight = (imgHeight * scale) / 3.78;

  const patternX = (pageWidth - displayWidth) / 2;
  const patternY = margin + 20;

  doc.addImage(imgData, "PNG", patternX, patternY, displayWidth, displayHeight);

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  const statsY = patternY + displayHeight + 10;
  doc.text("材料清单", margin, statsY);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`总豆子数: ${totalBeans} 颗`, pageWidth - margin, statsY, {
    align: "right",
  });

  const legendStartY = statsY + 8;
  const itemHeight = 8;
  const itemsPerRow = 2;
  const colWidth = (pageWidth - margin * 2) / itemsPerRow;

  stats.forEach((stat, index) => {
    const col = index % itemsPerRow;
    const row = Math.floor(index / itemsPerRow);
    const x = margin + col * colWidth;
    const y = legendStartY + row * itemHeight;

    doc.setFillColor(stat.color);
    doc.roundedRect(x, y - 5, 6, 6, 1, 1, "F");

    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text(`${stat.name} [${stat.code}]`, x + 8, y);
    doc.text(`${stat.count} 颗`, x + colWidth - 15, y, { align: "right" });
  });

  const footerY = pageHeight - margin;
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("拼豆图案设计器 - 按图拼豆，享受创作乐趣", pageWidth / 2, footerY, {
    align: "center",
  });

  doc.save(filename);
};
