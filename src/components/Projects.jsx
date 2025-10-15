import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button } from "@mui/material";
import { motion } from "framer-motion";

const projects = [
    { title: "To-Do List App", desc: "A simple React app without PostgreSQL backend.", link: "https://deepakrose.github.io/ToDoListApp/" },
    { title: "My Keeper App", desc: "A personal note-taking application built with React and MUI.", link: "https://deepakrose.github.io/MyKeeperApp/" },
    { title: "My Personal Site With Bootstrap", desc: "A responsive personal portfolio website built using Bootstrap.", link: "https://deepakrose.github.io/myPersonalSiteWithBootstrap/" },
];

function Projects() {
    return (
        <Box id="projects" sx={{ py: 8 }}>
            <Container>
                <Grid container spacing={4} justifyContent="flex-start">
                    <Grid item xs={12}>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                            Projects
                        </Typography>
                    </Grid>
                </Grid>

                <Grid
                    container
                    spacing={4}
                    justifyContent="center"
                    alignItems="stretch"
                >
                    {projects.map((proj, i) => (
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={6}
                            key={i}
                            sx={{
                                display: "flex",
                            }}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.8, delay: i * 0.3 }}
                            >

                                <Card
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        height: "100%",
                                        flexGrow: 1,
                                        boxShadow: 3,
                                        borderRadius: 2,
                                        transition: "transform 0.3s, box-shadow 0.3s",
                                        "&:hover": {
                                            transform: "translateY(-5px)",
                                            boxShadow: 6,
                                        },
                                    }}
                                >
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Typography variant="h6" gutterBottom>
                                            {proj.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{
                                                display: "-webkit-box",
                                                WebkitLineClamp: 4,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                            }}
                                        >
                                            {proj.desc}
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button
                                            size="small"
                                            color="primary"
                                            variant="contained"
                                            onClick={() => window.open(proj.link, "_blank")}
                                        >
                                            View
                                        </Button>
                                    </CardActions>
                                </Card>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>


            </Container>
        </Box>
    );
}

export default Projects;
