import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Stack,
    Grid,
    Paper,
    Link as MuiLink,
} from "@mui/material";
import { Email, Phone, LocationOn, GitHub } from "@mui/icons-material";
import { useRef, useState } from "react";
import emailjs from "emailjs-com";

function Contact() {
    const formRef = useRef();
    const [success, setSuccess] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_ayj2e9w",
                "template_qm1714m",
                formRef.current,
                "SXe9hu8ugXH9t3mB9"
            )
            .then(
                (result) => {
                    console.log(result.text);
                    setSuccess(true);
                    formRef.current.reset();
                },
                (error) => {
                    console.log(error.text);
                    setSuccess(false);
                }
            );
    };

    const iconStyle = {
        transition: "color 0.3s",
        "&:hover": { color: "#1976d2" },
    };

    return (
        <Box id="contact" sx={{ py: 8, backgroundColor: "#f5f5f5" }}>
            <Container maxWidth="lg">
                <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
                    Contact Me
                </Typography>
                <Typography variant="body1" mb={5} align="center">
                    Looking for exciting opportunities in web development. Let’s connect
                    and explore how I can contribute to your team.
                </Typography>

                <Grid
                    container
                    spacing={4}
                    alignItems="stretch"
                    justifyContent="center"
                >
                    <Grid item xs={12} md={6}>
                        <Paper
                            elevation={3}
                            sx={{
                                p: 4,
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                            }}
                        >
                            <Box component="form" ref={formRef} onSubmit={handleSubmit}>
                                <Stack spacing={2}>
                                    <TextField label="Your Name" name="name" fullWidth required />
                                    <TextField
                                        label="Your Email"
                                        type="email"
                                        name="email"
                                        fullWidth
                                        required
                                    />
                                    <TextField
                                        label="Message"
                                        multiline
                                        rows={6}
                                        name="message"
                                        fullWidth
                                        required
                                    />
                                    <Button variant="contained" color="primary" type="submit">
                                        Send Message
                                    </Button>
                                </Stack>

                                {success === true && (
                                    <Typography mt={2} color="green" fontWeight="bold">
                                        We’ve received your message.
                                    </Typography>
                                )}
                                {success === false && (
                                    <Typography mt={2} color="red" fontWeight="bold">
                                        Failed to send message.
                                    </Typography>
                                )}
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Paper
                            elevation={3}
                            sx={{
                                p: 4,
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                transition: "transform 0.3s, box-shadow 0.3s",
                                "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: 6,
                                },
                            }}
                        >
                            <Typography variant="h6" gutterBottom>
                                Contact Info
                            </Typography>
                            <Stack spacing={2}>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <MuiLink
                                        href="mailto:vimaldeepak2010@gmail.com"
                                        underline="none"
                                        sx={{ display: "flex", alignItems: "center" }}
                                    >
                                        <Email sx={iconStyle} />
                                        <Typography variant="body1" sx={{ ml: 1 }}>
                                            vimaldeepak2010@gmail.com
                                        </Typography>
                                    </MuiLink>
                                </Stack>

                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <MuiLink
                                        href="tel:+919080370337"
                                        underline="none"
                                        sx={{ display: "flex", alignItems: "center" }}
                                    >
                                        <Phone sx={iconStyle} />
                                        <Typography variant="body1" sx={{ ml: 1 }}>
                                            +91 8903322313
                                        </Typography>
                                    </MuiLink>
                                </Stack>

                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <MuiLink
                                        href="https://www.google.com/maps/place/Bangalore,+India"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="none"
                                        sx={{ display: "flex", alignItems: "center" }}
                                    >
                                        <LocationOn sx={iconStyle} />
                                        <Typography variant="body1" sx={{ ml: 1 }}>
                                            Bangalore, India
                                        </Typography>
                                    </MuiLink>
                                </Stack>

                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <MuiLink
                                        href="https://github.com/dashboard"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="none"
                                        sx={{ display: "flex", alignItems: "center" }}
                                    >
                                        <GitHub sx={iconStyle} />
                                        <Typography variant="body1" sx={{ ml: 1 }}>
                                            github.com/VimalDeepak
                                        </Typography>
                                    </MuiLink>
                                </Stack>
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}

export default Contact;
