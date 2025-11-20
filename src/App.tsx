import React, { useState } from "react";
import chroma from "chroma-js";
import { Container, Stack, Typography } from "@mui/material";
import ColorInput from "./components/ColorInput";
import ColorScale from "./components/ColorScale";
import { useTheme } from "@mui/material/styles";

function App() {
  const [color, setColor] = useState("#4f46e5");
  const [validColor, setValidColor] = useState("#4f46e5");
  const theme = useTheme();

  const handleColorChange = (value: string) => {
    setColor(value);
    if (chroma.valid(value)) {
      setValidColor(value);
    }
  };

  return (
    <Stack direction="row" flexGrow={1} sx={{ height: "100vh" }}>
      <Container
        sx={{
          width: 300,
          p: 3,
          borderRight: "1px solid",
          borderColor: "divider",
        }}
      >
        <ColorInput color={color} onColorChange={handleColorChange} />
      </Container>
      <Stack
        direction="row"
        spacing={3}
        sx={(theme) => ({
          backgroundColor: theme.palette.background.default,
          p: 5,
          width: "100%",
          overflowY: "auto",
        })}
      >
        <ColorScale hex={validColor} />
      </Stack>
    </Stack>
  );
}

export default App;
