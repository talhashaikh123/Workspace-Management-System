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
import { Link } from "react-router-dom";

const EmployeeRegister = () => {
  const theme = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [phone, setPhone] = useState("");
  const [joinDate, setJoinDate] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleRegister = async () => {
    setError("");
    if (!name || !email || !password) {
      setError("Name, email and password are required.");
      return;
    }
    try {
      const response = await fetch(apiUrl("/employee/auth/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, department, position, phone, joinDate }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data?.message || "Registration failed");
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <Box
        width="100%"
        height="100vh"
        display="flex"
        justifyContent="center"
        alignItems="center"
        backgroundColor={theme.palette.background.default}
      >
        <Card sx={{ maxWidth: 480, borderRadius: "1.5rem", backgroundColor: theme.palette.background.alt }}>
          <CardContent sx={{ p: "2.5rem", textAlign: "center" }}>
            <HourglassEmptyOutlined sx={{ fontSize: "4rem", color: "#ff9800", mb: "1rem" }} />
            <Typography variant="h3" fontWeight="bold" mb="1rem">
              Registration Submitted
            </Typography>
            <Typography color={theme.palette.secondary[300]} mb="2rem">
              Your account is pending admin approval. You will be able to log in once an admin approves your request.
            </Typography>
            <Link to="/employee/login" style={{ textDecoration: "none" }}>
              <Button variant="contained" fullWidth>
                Go to Login
              </Button>
            </Link>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box
      width="100%"
      minHeight="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      backgroundColor={theme.palette.background.default}
      py="2rem"
    >
      <Box
        width="480px"
        p="2rem"
        borderRadius="1rem"
        backgroundColor={theme.palette.background.alt}
      >
        <Typography variant="h3" mb="0.5rem">
          Employee Registration
        </Typography>
        <Typography color={theme.palette.secondary[300]} mb="2rem">
          Create your account — admin approval required before login.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: "1rem" }}>{error}</Alert>}

        <TextField fullWidth label="Full Name *" margin="normal" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField fullWidth label="Email *" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth type="password" label="Password *" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <TextField fullWidth label="Department" margin="normal" value={department} onChange={(e) => setDepartment(e.target.value)} />
        <TextField fullWidth label="Position / Job Title" margin="normal" value={position} onChange={(e) => setPosition(e.target.value)} />
        <TextField fullWidth label="Phone Number" margin="normal" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <TextField fullWidth type="date" label="Join Date" margin="normal" value={joinDate} onChange={(e) => setJoinDate(e.target.value)} InputLabelProps={{ shrink: true }} />

        <Button fullWidth sx={{ mt: 3 }} variant="contained" onClick={handleRegister}>
          Submit Registration
        </Button>

        <Typography mt="1rem" textAlign="center">
          Already have an account?{" "}
          <Link to="/employee/login" style={{ color: "#1976d2", textDecoration: "none", fontWeight: "bold" }}>
            Sign In
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default EmployeeRegister;
