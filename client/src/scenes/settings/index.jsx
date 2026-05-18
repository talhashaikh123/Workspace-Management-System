import React, { useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Typography,
  useTheme,
  Card,
  CardContent,
  Switch,
  Divider,
  TextField,
  Button,
} from "@mui/material";

import { useDispatch } from "react-redux";

import { setMode } from "state";

const Settings = () => {
  const dispatch = useDispatch();

  const theme = useTheme();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(user?.name || "");

  const [email, setEmail] = useState(user?.email || "");

  const [darkMode, setDarkMode] = useState(user?.darkMode ?? true);

  const [notifications, setNotifications] = useState(
    user?.notifications ?? true,
  );

  const handleSave = async () => {
    try {
      const response = await fetch(apiUrl("/user/update"), {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: JSON.stringify({
          name,
          email,
          darkMode,
          notifications,
        }),
      });

      const data = await response.json();

      localStorage.setItem("user", JSON.stringify(data || {}));

      alert("Settings updated");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box m="1.5rem 2.5rem">
      {/* HEADER */}
      <Box mb="2rem">
        <Typography variant="h2" fontWeight="bold">
          Settings
        </Typography>

        <Typography color={theme.palette.secondary[300]} mt="0.5rem">
          Manage your account preferences and application settings
        </Typography>
      </Box>

      {/* SETTINGS CARD */}
      <Card
        sx={{
          backgroundColor: theme.palette.background.alt,
          borderRadius: "1.5rem",
          maxWidth: "1000px",
        }}
      >
        <CardContent
          sx={{
            p: "2rem",
          }}
        >
          {/* ACCOUNT SETTINGS */}
          <Typography variant="h4" fontWeight="bold" mb="1.5rem">
            Account Settings
          </Typography>

          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))"
            gap="1.5rem"
          >
            <TextField
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <TextField
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />
          </Box>

          <Divider sx={{ my: "2rem" }} />

          {/* APP SETTINGS */}
          <Typography variant="h4" fontWeight="bold" mb="1.5rem">
            Application Settings
          </Typography>

          <Box display="flex" flexDirection="column" gap="1.5rem">
            {/* DARK MODE */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="h6">Dark Mode</Typography>

                <Typography color={theme.palette.secondary[300]}>
                  Enable dark theme for dashboard
                </Typography>
              </Box>

              <Switch
                checked={darkMode}
                onChange={(e) => {
                  setDarkMode(e.target.checked);

                  dispatch(setMode());
                }}
              />
            </Box>

            {/* NOTIFICATIONS */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="h6">Notifications</Typography>

                <Typography color={theme.palette.secondary[300]}>
                  Receive workspace activity notifications
                </Typography>
              </Box>

              <Switch
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
            </Box>
          </Box>

          <Divider sx={{ my: "2rem" }} />

          {/* PASSWORD */}
          <Typography variant="h4" fontWeight="bold" mb="1.5rem">
            Security
          </Typography>

          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))"
            gap="1.5rem"
          >
            <TextField label="New Password" type="password" fullWidth />

            <TextField label="Confirm Password" type="password" fullWidth />
          </Box>

          {/* SAVE BUTTON */}
          <Box mt="2rem">
            <Button
              onClick={handleSave}
              variant="contained"
              sx={{
                px: "2rem",
                py: "0.8rem",
                borderRadius: "10px",
              }}
            >
              Save Changes
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Settings;
