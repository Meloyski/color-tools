import { TextField, Box, InputAdornment } from "@mui/material";
import React from "react";
import chroma from "chroma-js";

type Props = {
  color: string;
  onColorChange: (value: string) => void;
};

const stripHash = (v: string) => v.replace(/^#/, "");

const ColorInput: React.FC<Props> = ({ color, onColorChange }) => {
  // Always store/show the value without "#"
  const valueNoHash = stripHash(color);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Prevent user from typing "#"
    const val = stripHash(e.target.value);
    onColorChange("#" + val);
  };

  const isValid = chroma.valid("#" + valueNoHash);

  return (
    <Box sx={{ my: 2 }}>
      <TextField
        label="Base Color"
        variant="outlined"
        value={valueNoHash}
        onChange={handleChange}
        fullWidth
        error={!isValid}
        InputProps={{
          startAdornment: <InputAdornment position="start">#</InputAdornment>,
        }}
        helperText={
          !isValid
            ? "Please enter a valid hex color (e.g. 4f46e5)"
            : "Enter a hex color"
        }
      />
    </Box>
  );
};

export default ColorInput;
