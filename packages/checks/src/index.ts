export { installMeasures, type Measures, type MeasureOptions } from "./measures.ts";

/** The widths every page and screen is measured at: a phone, a tablet, a laptop and a wide screen. */
export const WIDTHS = [360, 768, 1280, 1920] as const;

/** The two themes every page and screen is measured in, as the value of `data-theme` on the root. */
export const THEMES = ["light", "dark"] as const;
