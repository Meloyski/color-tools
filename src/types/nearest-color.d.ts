declare module "color-namer" {
  type PaletteName = "html" | "pantone" | "x11" | "crayola";
  export interface ColorNameResultEntry {
    name: string;
    hex: string;
    distance: number;
  }
  export interface ColorNameResult {
    html: ColorNameResultEntry[];
    pantone: ColorNameResultEntry[];
    x11: ColorNameResultEntry[];
    crayola: ColorNameResultEntry[];
  }
  function namer(hex: string): ColorNameResult;
  export default namer;
}
