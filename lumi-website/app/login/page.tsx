"use client";
import { useState } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

import Header from "@/components/header";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signIn() {
    try {
      const response = await axios.post("http://localhost:3000/auth/login", { email, password });
      console.log(response.status);
      localStorage.setItem("token", response.data.access_token);
      router.push("/select-hairdresser");
    } catch (error) {
      alert("failed to login " + error);
    }
  }

  const router = useRouter();
  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={4}>
      <Header />
      <Typography variant="h3" fontWeight="bold" mt={4}>
        login
      </Typography>
      <TextField sx={{ width: "20%", height: "3%" }} helperText="Indtast venligst din email" label="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField sx={{ width: "20%", height: "3%" }} helperText="Indtast venligst din adgangskode" label="adgangskode" value={password} onChange={(e) => setPassword(e.target.value)} />
      <Button sx={{ width: "20%", height: "3%" }} variant="contained" onClick={signIn}>
        login in
      </Button>
      <Button sx={{ width: "20%", height: "3%" }} variant="contained" onClick={() => router.push("/signup")}>
        sign up
      </Button>
    </Box>
  );
}
