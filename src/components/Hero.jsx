import { Box, Typography, Button, Stack, Avatar } from "@mui/material";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { GitHub, LinkedIn } from "@mui/icons-material";

function Hero() {
    return (
        <Box
            id="home"
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                background: "linear-gradient(135deg, #1976d2, #64b5f6)",
                color: "white",
                p: 4,
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Avatar
                    alt="Gilly"
                    src="./MyPhoto2.jpg"
                    sx={{ width: 140, height: 140, mb: 2, border: "3px solid white" }}
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <Typography variant="h3" fontWeight="bold">
                    Hi, I'm VimalDeepak 👋
                </Typography>
                <Typography variant="h6" sx={{ mt: 1, maxWidth: 600, mx: "auto" }}>
                    A passionate Web Developer crafting modern web experiences using React, Node, and PostgreSQL.
                </Typography>

                <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: "center" }}>

                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        offset={-70}
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="contained"
                            color="secondary"
                            component={motion.button}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View Projects
                        </Button>
                    </Link>


                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        offset={-70}
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="outlined"
                            color="inherit"
                            component={motion.button}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Contact Me
                        </Button>
                    </Link>
                </Stack>

                <Stack direction="row" spacing={3} sx={{ mt: 4, justifyContent: "center" }}>
                    <a href="https://github.com/dashboard" target="_blank" rel="noreferrer" style={{ color: "white" }}>
                        <GitHub fontSize="large" />
                    </a>

                </Stack>
            </motion.div>
        </Box>
    );
}

export default Hero;
