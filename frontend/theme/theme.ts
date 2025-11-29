"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#FBE645" },
    secondary: { main: "#FCAE3B" },
    background: {
      default: "#0F0F0F",
      paper: "rgba(255,255,255,0.08)",
    },
    text: {
      primary: "#fff",
      secondary: "#ccc",
    },
  },
  shape: { borderRadius: 20 },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
  },
});

export default theme;
