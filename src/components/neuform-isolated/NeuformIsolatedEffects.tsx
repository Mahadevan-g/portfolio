import type { CSSProperties } from "react";

export type NeuformIsolatedEffectProps = {
  mode?: "light" | "dark";
  hue?: number;
  saturation?: number;
  brightness?: number;
  className?: string;
  style?: CSSProperties;
};
