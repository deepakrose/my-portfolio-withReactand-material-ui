import { Box, Typography } from "@mui/material";

function Footer() {
    return (
        <Box sx={{ py: 3, textAlign: "center", backgroundColor: "#1976d2", color: "white" }}>
            <Typography variant="body2">
                © {new Date().getFullYear()} VimalDeepak | Built with ❤️ using React & MUI
            </Typography>
        </Box>
    );
}

export default Footer;
