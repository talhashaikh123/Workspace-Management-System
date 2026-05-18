import React, { useState } from "react";
import { apiUrl } from "utils/api";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const theme = useTheme();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(apiUrl("/auth/login"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data?.token) {
        localStorage.setItem("token", data.token);

        localStorage.setItem("user", JSON.stringify(data.user || {}));

        navigate("/dashboard");
      }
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
          Nexus Admin Login
        </Typography>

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
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography mt="1rem" textAlign="center">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#1976d2",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Create Account
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;
