import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#355872",
    },
    secondary: {
      main: "#7AAACE",
    },
    background: {
      default: "#F7F8F0",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h6: {
      fontWeight: 600,
      color: "#355872",
    },
  },
});

export default theme;
