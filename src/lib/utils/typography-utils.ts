"use client";
// lib/utils/typography-utils.ts
import { AccessibilitySettings, useThemeSwitcher } from "@/ui/components/theme/theme-context";

/**
 * Computes a dampened scaling factor from fontSize percent (100 = normal).
 */
function getScaledFontFactor(fontSize: number): number {
  return 1 + (fontSize - 100) * 0.005;
}

/**
 * Scales a clamp(...) string using the current accessibilitySettings from context.
 * Example input: "clamp(14px, 2vw, 18px)"
 */
export function scaleClamp(clampString: string, accessibilitySettings: AccessibilitySettings): string {
  const factor = getScaledFontFactor(accessibilitySettings.fontSize);

  const match = clampString.match(/clamp\(([^,]+),([^,]+),([^)]+)\)/);
  if (!match) {
    console.warn("Invalid clamp() string:", clampString);
    return clampString;
  }

  const [, min, preferred, max] = match.map(s => s.trim());
  return `clamp(calc(${min} * ${factor}), calc(${preferred} * ${factor}), calc(${max} * ${factor}))`;
}

/**
 * Scales lineHeight from accessibilitySettings to unitless number.
 */
export function scaleLineHeight(): number {
  const { accessibilitySettings } = useThemeSwitcher();
  return accessibilitySettings.lineHeight / 100;
}

/**
 * Scales letterSpacing from accessibilitySettings to em (100 = 0em, 110 = 0.01em).
 */
export function scaleLetterSpacing(): string {
  const { accessibilitySettings } = useThemeSwitcher();
  return `${((accessibilitySettings.letterSpacing - 100) * 0.001).toFixed(3)}em`;
}
