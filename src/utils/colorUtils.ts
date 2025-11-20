import chroma from "chroma-js";
import nearestColor from "nearest-color";
import { colornames as colorNames } from "color-name-list";

export function isValidHex(hex: string): boolean {
  return /^#([A-Fa-f0-9]{3}){1,2}$/.test(hex.trim());
}

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
export type ColorScaleEntry = { label: number; color: string; isBase: boolean };

// Fixed lightness values for 50 and 900
const L_50 = 0.97;
const L_900 = 0.16;

export function getHexAndLightness(hex: string) {
  const [h, s, l] = chroma(hex).hsl();
  const step = lightnessToStep(l, L_50, L_900);
  return {
    hex,
    hsl: { h, s, l },
    lightness: l,
    lightnessPercent: Math.round(l * 100),
    recommendedStep: step,
  };
}

// Map lightness to scale step using fixed ends
function lightnessToStep(lightness: number, l50: number, l900: number) {
  const t = (l50 - lightness) / (l50 - l900);
  const stepValue = Math.round(t * 850 + 50); // 50–900
  let closest = STEPS[0];
  let diff = Math.abs(stepValue - closest);
  for (const s of STEPS) {
    const d = Math.abs(stepValue - s);
    if (d < diff) {
      closest = s;
      diff = d;
    }
  }
  return closest;
}

export function generateColorScale(
  hex: string,
  l50: number = L_50,
  l900: number = L_900
): ColorScaleEntry[] {
  const [h, s, l] = chroma(hex).hsl();
  const baseStep = lightnessToStep(l, l50, l900);
  const baseIndex = STEPS.indexOf(baseStep);

  const lighterSteps = STEPS.slice(0, baseIndex);
  const darkerSteps = STEPS.slice(baseIndex + 1);

  const lighterColors: ColorScaleEntry[] = lighterSteps.map((step) => {
    const t = (step - 50) / (baseStep - 50);
    const targetL = l50 - t * (l50 - l);
    return {
      label: step,
      color: chroma.hsl(h, s, targetL).hex(),
      isBase: false,
    };
  });

  const darkerColors: ColorScaleEntry[] = darkerSteps.map((step) => {
    const t = (step - baseStep) / (900 - baseStep);
    const targetL = l - t * (l - l900);
    return {
      label: step,
      color: chroma.hsl(h, s, targetL).hex(),
      isBase: false,
    };
  });

  return [
    ...lighterColors,
    { label: baseStep, color: hex, isBase: true },
    ...darkerColors,
  ];
}

function normalizeHex(hex: string): string {
  let h = hex.trim().replace(/^#/, "").toLowerCase();
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  return "#" + h;
}

// Exact color name from the dataset
export function getColorName(hex: string): string | undefined {
  const normalizedHex = normalizeHex(hex);
  const found = colorNames.find(
    (entry) => entry.hex.toLowerCase() === normalizedHex
  );
  return found?.name;
}

// Nearest color name (fuzzy match)
const colorMap = Object.fromEntries(
  colorNames.map(({ name, hex }) => [name, hex])
);
const getNearest = nearestColor.from(colorMap);

export function getNearestColorName(hex: string): string {
  const result = getNearest(hex);
  return result?.name ?? "Unknown";
}

export function getBestColorName(hex: string): string {
  return getColorName(hex) ?? getNearestColorName(hex);
}

export function getAccessibleTextColor(
  bgColor: string,
  minContrast: number = 4.5
): "#000" | "#fff" {
  const contrastBlack = chroma.contrast(bgColor, "#000");
  const contrastWhite = chroma.contrast(bgColor, "#fff");
  // Prefer higher contrast if both pass, otherwise fall back to the one that passes
  if (contrastBlack >= minContrast && contrastBlack >= contrastWhite)
    return "#000";
  if (contrastWhite >= minContrast) return "#fff";
  // Neither passes: pick the one with higher contrast as fallback
  return contrastBlack > contrastWhite ? "#000" : "#fff";
}
