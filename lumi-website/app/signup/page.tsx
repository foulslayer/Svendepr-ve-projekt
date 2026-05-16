"use client";
import { useState } from "react";
import { Box, Typography, TextField, Button, InputAdornment } from "@mui/material";

import Header from "@/components/header";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function signup() {
  const [first_name, setFirst_name] = useState("");
  const [last_name, setLast_name] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tlf, setTlf] = useState("");

  const [firstnameError, setFirstnameError] = useState("");
  const [lastnameError, setLastnameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [tlfError, setTlfError] = useState("");

  const validatePassword = (value: string) => {
    const regex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
    if (!regex.test(value)) {
      setPasswordError("adgangskode skal være mindst 8 tegn og indeholde mindst én stort bogstav, én lille bogstav, et tal og et specialtegn (#?!@$%^&*-)");
    } else {
      setPasswordError("");
    }
  };

  const validateFirstname = (value: string) => {
    if (value.length >= 2 && value.length <= 60) {
      setFirstnameError("");
    } else {
      setFirstnameError("Fornavn skal være mellem 2 og 60 tegn");
    }
  };

  const validateLastname = (value: string) => {
    if (value.length >= 2 && value.length <= 60) {
      setLastnameError("");
    } else {
      setLastnameError("efternavn skal være mellem 2 og 60 tegn");
    }
  };

  const validateEmail = (value: string) => {
    const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!regex.test(value)) {
      setEmailError("Email skal være gyldig");
    } else {
      setEmailError("");
    }
  };

  const validatephonenummer = (value: string) => {
    const regex = /^(\+45\s?)?(?:[2-9]\d)(?:\s?\d{2}){3}$/;
    if (!regex.test(value)) {
      setTlfError("Telefonnummer skal være et gyldigt dansk nummer");
    } else {
      setTlfError("");
    }
  };

  async function register() {
    let formattedTlf = tlf.replace(/\s/g, "");

    if (!formattedTlf.startsWith("+45")) {
      formattedTlf = "+45" + formattedTlf;
    }

    try {
      const response = await axios.post("http://localhost:3000/auth/register", { first_name, last_name, email, password, tlf: formattedTlf });
      console.log(response.status);
      router.push("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apierror = error.response?.data.message;
        alert("failed to signup " + apierror);
      }
    }
  }

  const router = useRouter();
  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      <Header />
      <Typography variant="h3" fontWeight="bold">
        sign up
      </Typography>

      <TextField
        sx={{ width: "20%", height: "3%" }}
        label="fornavn"
        value={first_name}
        onChange={(e) => {
          setFirst_name(e.target.value);
          validateFirstname(e.target.value);
        }}
        error={!!firstnameError}
        helperText={firstnameError}
      />
      <TextField
        sx={{ width: "20%", height: "3%" }}
        label="efternavn"
        value={last_name}
        onChange={(e) => {
          setLast_name(e.target.value);
          validateLastname(e.target.value);
        }}
        error={!!lastnameError}
        helperText={lastnameError}
      />
      <TextField
        sx={{ width: "20%", height: "3%" }}
        label="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validateEmail(e.target.value);
        }}
        error={!!emailError}
        helperText={emailError}
      />

      <TextField
        sx={{ width: "20%", height: "3%" }}
        label="adgangskode"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          validatePassword(e.target.value);
        }}
        error={!!passwordError}
        helperText={passwordError}
      />
      <TextField
        sx={{ width: "20%", height: "3%" }}
        label="telefonnummer"
        value={tlf}
        onChange={(e) => {
          setTlf(e.target.value);
          validatephonenummer(e.target.value);
        }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">+45</InputAdornment>,
          },
        }}
        error={!!tlfError}
        helperText={tlfError}
      />
      <Button sx={{ width: "20%", height: "3%" }} variant="contained" onClick={register} disabled={!!firstnameError || !!lastnameError || !!emailError || !!passwordError || !!tlfError || !first_name || !last_name || !email || !password || !tlf}>
        sign up
      </Button>
    </Box>
  );
}
