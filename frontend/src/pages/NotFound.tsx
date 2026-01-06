import { Typography, Container } from "@mui/material";

export default function NotFound() {
  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        404 – Page Not Found
      </Typography>
      <Typography color="text.secondary">
        The page you are looking for does not exist.
      </Typography>
    </Container>
  );
}
