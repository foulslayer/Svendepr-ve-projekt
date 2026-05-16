"use client";
import { Box, Typography, Button } from "@mui/material";
import Header from "../components/header";
import Footer from "@/components/footer";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <Box display="flex" flexDirection="column" alignItems="center">
      <Header />

      <Box display="flex" flexDirection="column" alignItems="center" mt={6}>
        <video src="/dashboardvideo.mp4" autoPlay loop muted style={{ width: "30%", height: "auto" }} />

        <Button variant="contained" sx={{ m: 6 }} onClick={() => router.push("/login")}>
          Book
        </Button>
      </Box>
      <Footer />
    </Box>
  );
}
