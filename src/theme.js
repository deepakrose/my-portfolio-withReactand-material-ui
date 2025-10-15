import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1976d2",
        },
        secondary: {
            main: "#ff4081",
        },
    },
    typography: {
        fontFamily: "'Poppins', sans-serif",
    },
});

export default theme;
