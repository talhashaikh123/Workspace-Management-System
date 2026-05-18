import React, { useState } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Button,
  TextField,
  Typography,
  useTheme,
  Alert,
  Card,
  CardContent,
} from "@mui/material";
import { HourglassEmptyOutlined } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

const EmployeeLogin = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pendingState, setPendingState] = useState(null); // "Pending" | "Rejected"

  const handleLogin = async () => {
    setError("");
    setPendingState(null);
    try {
      const response = await fetch(apiUrl("/employee/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.status === 403) {
        setPendingState(data?.approvalStatus);
        setError(data?.message || "Employee approval is pending.");
        return;
      }

      if (!response.ok) {
        setError(data?.message || "Login failed");
        return;
      }

      localStorage.setItem("employeeToken", data?.token || "");
      localStorage.setItem("employee", JSON.stringify(data?.employee || {}));
      navigate("/employee/dashboard");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  if (pendingState === "Pending") {
    return (
      <Box
        width="100%"
        height="100vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
        backgroundColor={theme.palette.background.default}
      >
        <Card sx={{ maxWidth: 440, borderRadius: "1.5rem", backgroundColor: theme.palette.background.alt }}>
          <CardContent sx={{ p: "2.5rem", textAlign: "center" }}>
            <HourglassEmptyOutlined sx={{ fontSize: "4rem", color: "#ff9800", mb: "1rem" }} />
            <Typography variant="h3" fontWeight="bold" mb="1rem">
              Awaiting Approval
            </Typography>
            <Typography color={theme.palette.secondary[300]} mb="2rem">
              Your account is pending admin approval. Please check back later.
            </Typography>
            <Button variant="outlined" onClick={() => setPendingState(null)}>
              Back to Login
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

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
        <Typography variant="h3" mb="0.5rem">
          Employee Portal
        </Typography>
        <Typography color={theme.palette.secondary[300]} mb="2rem">
          Sign in to your employee account
        </Typography>

        {error && !pendingState && (
          <Alert severity="error" sx={{ mb: "1rem" }}>{error}</Alert>
        )}

        <TextField fullWidth label="Email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />

        <Button fullWidth sx={{ mt: 3 }} variant="contained" onClick={handleLogin}>
          Sign In
        </Button>

        <Typography mt="1rem" textAlign="center">
          Don&apos;t have an account?{" "}
          <Link to="/employee/register" style={{ color: "#1976d2", textDecoration: "none", fontWeight: "bold" }}>
            Register
          </Link>
        </Typography>

        <Typography mt="0.5rem" textAlign="center">
          <Link to="/login" style={{ color: theme.palette.secondary[300], textDecoration: "none", fontSize: "0.85rem" }}>
            Admin Login →
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default EmployeeLogin;
