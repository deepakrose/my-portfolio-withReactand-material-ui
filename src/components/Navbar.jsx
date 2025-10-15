import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-scroll";

function Navbar() {
    const navItems = [
        { label: "Home", to: "home" },
        { label: "About", to: "about" },
        { label: "Projects", to: "projects" },
        { label: "Contact", to: "contact" },
    ];

    return (
        <AppBar position="sticky" color="primary">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    VimalDeepak S
                </Typography>

                <Stack direction="row" spacing={2}>
                    {navItems.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            smooth={true}
                            duration={500}
                            offset={-70}
                            spy={true}
                            activeClass="activeNav"
                            style={{ textDecoration: "none" }}
                        >
                            <Button
                                color="inherit"
                                sx={{
                                    "&.activeNav": {
                                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                                        color: "white",
                                        borderRadius: "8px",
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        </Link>
                    ))}
                </Stack>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
