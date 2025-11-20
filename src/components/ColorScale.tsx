import React from "react";
import { Stack, Typography } from "@mui/material";
import {
  isValidHex,
  getHexAndLightness,
  generateColorScale,
  getColorName,
  getNearestColorName,
  getAccessibleTextColor,
} from "../utils/colorUtils";
import chroma from "chroma-js";

type Props = {
  hex: string;
};

const ColorScale: React.FC<Props> = ({ hex }) => {
  const valid = isValidHex(hex);

  // Early return if not valid
  if (!valid) return null;

  const { lightness, lightnessPercent, recommendedStep } =
    getHexAndLightness(hex);
  const scale = generateColorScale(hex);

  const colorName = getColorName(hex) ?? getNearestColorName(hex);
  const mainTextColor = getAccessibleTextColor(hex);

  const [h, s, l] = chroma(hex).hsl();
  // Convert to classic CSS string
  const hslString = `${Math.round(h)}, ${Math.round(s * 100)}, ${Math.round(
    l * 100
  )}`;
  // "hsl(243, 72%, 59%)"

  return (
    <Stack
      sx={{
        minWidth: 300,
        maxWidth: 300,
        borderRadius: 2,
        overflow: "hidden",
        flexGrow: 1,
      }}
    >
      <Stack
        spacing="auto"
        p={2}
        sx={{ backgroundColor: hex, height: 150, color: mainTextColor }}
      >
        <Typography variant="h6">{colorName}</Typography>
        <Stack>
          <Typography variant="body2">Hex: {hex}</Typography>
          <Typography variant="body2">RGB: {chroma(hex).css()}</Typography>
          <Typography variant="body2">HSL: {hslString}</Typography>
        </Stack>
      </Stack>

      <Stack flexGrow={1}>
        {scale.map(({ label, color, isBase }) => {
          const textColor = getAccessibleTextColor(color);
          return (
            <Stack
              key={label}
              flexGrow={1}
              justifyContent="center"
              sx={{
                background: color,
                py: 1,
                px: 2,
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", color: textColor }}
              >
                {label} {isBase && <>(Base)</>}
              </Typography>
              <Typography variant="body2" sx={{ color: textColor }}>
                {color}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Stack>
  );
};

export default ColorScale;
