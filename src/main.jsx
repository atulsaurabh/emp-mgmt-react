import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// MUI Theme
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

// Custom Theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2", // blue
    },
    secondary: {
      main: "#ff4081", // pink
    },
    background: {
      default: "#f4f6f8",
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h5: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10,
  },
});

// Render App
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Normalizes styles */}
      <App />
    </ThemeProvider>
  </React.StrictMode>
);