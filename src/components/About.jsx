import { Box, Typography, Container } from "@mui/material";

function About() {
    return (
        <Box id="about" sx={{ py: 8, backgroundColor: "#f5f5f5" }}>
            <Container>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    About Me
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 700 }}>
                    I'm a self-taught web developer with a background in finance and manufacturing.
                    Currently, I’m focusing on full-stack development using React, Node.js, and PostgreSQL.
                    I enjoy turning complex problems into simple, elegant solutions.
                </Typography>
            </Container>
        </Box>
    );
}

export default About;
