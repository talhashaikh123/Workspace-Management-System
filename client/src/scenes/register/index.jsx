import React, { useState } from "react";
import { apiUrl } from "utils/api";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const theme = useTheme();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const response = await fetch(apiUrl("/auth/register"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      localStorage.setItem("user", JSON.stringify(data?.user || {}));

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box
      width="100%"
      height="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      backgroundColor={theme.palette.background.default}
    >
      <Box
        width="400px"
        p="2rem"
        borderRadius="1rem"
        backgroundColor={theme.palette.background.alt}
      >
        <Typography variant="h3" mb="2rem">
          Nexus Admin Register
        </Typography>

        <TextField
          fullWidth
          label="Name"
          margin="normal"
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          fullWidth
          sx={{ mt: 3 }}
          variant="contained"
          onClick={handleRegister}
        >
          Register
        </Button>
        <Typography mt="1rem" textAlign="center">
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Register;
