import type { ColorPreset } from "@/types";

export const colorPresets: ColorPreset[] = [
  { name: "白色", hex: "#FFFFFF", code: "W01" },
  { name: "黑色", hex: "#1A1A1A", code: "B01" },
  { name: "灰色", hex: "#999999", code: "G01" },
  { name: "浅灰", hex: "#D4D4D4", code: "G02" },
  { name: "深灰", hex: "#5C5C5C", code: "G03" },
  { name: "红色", hex: "#E53935", code: "R01" },
  { name: "深红", hex: "#B71C1C", code: "R02" },
  { name: "浅红", hex: "#FFCDD2", code: "R03" },
  { name: "粉红", hex: "#FF8FAB", code: "P01" },
  { name: "深粉", hex: "#F06292", code: "P02" },
  { name: "浅粉", hex: "#FCE4EC", code: "P03" },
  { name: "橙色", hex: "#FB8C00", code: "O01" },
  { name: "深橙", hex: "#E65100", code: "O02" },
  { name: "浅橙", hex: "#FFE0B2", code: "O03" },
  { name: "黄色", hex: "#FDD835", code: "Y01" },
  { name: "深黄", hex: "#F9A825", code: "Y02" },
  { name: "浅黄", hex: "#FFF9C4", code: "Y03" },
  { name: "绿色", hex: "#43A047", code: "G04" },
  { name: "深绿", hex: "#1B5E20", code: "G05" },
  { name: "浅绿", hex: "#C8E6C9", code: "G06" },
  { name: "薄荷绿", hex: "#66BB6A", code: "G07" },
  { name: "青色", hex: "#00ACC1", code: "C01" },
  { name: "深青", hex: "#006064", code: "C02" },
  { name: "浅青", hex: "#B2EBF2", code: "C03" },
  { name: "蓝色", hex: "#1E88E5", code: "B02" },
  { name: "深蓝", hex: "#0D47A1", code: "B03" },
  { name: "浅蓝", hex: "#BBDEFB", code: "B04" },
  { name: "天蓝色", hex: "#42A5F5", code: "B05" },
  { name: "紫色", hex: "#8E24AA", code: "V01" },
  { name: "深紫", hex: "#4A148C", code: "V02" },
  { name: "浅紫", hex: "#E1BEE7", code: "V03" },
  { name: "棕色", hex: "#6D4C41", code: "BR01" },
  { name: "深棕", hex: "#3E2723", code: "BR02" },
  { name: "浅棕", hex: "#D7CCC8", code: "BR03" },
  { name: "肤色", hex: "#FFCCBC", code: "S01" },
  { name: "深肤", hex: "#FFAB91", code: "S02" },
];

export const getColorName = (hex: string): string => {
  const preset = colorPresets.find(
    (c) => c.hex.toLowerCase() === hex.toLowerCase(),
  );
  return preset?.name || "自定义";
};

export const getColorCode = (hex: string): string => {
  const preset = colorPresets.find(
    (c) => c.hex.toLowerCase() === hex.toLowerCase(),
  );
  return preset?.code || "---";
};

export const defaultColor = "#E53935";
