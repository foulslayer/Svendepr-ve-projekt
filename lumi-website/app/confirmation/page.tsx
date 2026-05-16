"use client";
import { Box, Typography, Button } from "@mui/material";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Header />

      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" flexGrow={1} textAlign="center" px={2}>
        <Typography variant="h4" gutterBottom>
          Din booking er bekræftet
        </Typography>
        <Typography variant="h6">Vi glæder os til at se dig</Typography>
      </Box>

      <Footer />
    </Box>
  );
}
