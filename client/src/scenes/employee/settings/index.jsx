import React, { useState } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Typography,
  useTheme,
  Card,
  CardContent,
  TextField,
  Button,
  Divider,
  Switch,
  Alert,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { setMode } from "state";

const EmployeeSettings = () => {
  const theme = useTheme();
  const dispatch = useDispatch();

  const employee = JSON.parse(localStorage.getItem("employee") || "{}");

  const [name, setName] = useState(employee?.name || "");
  const [email, setEmail] = useState(employee?.email || "");
  const [department, setDepartment] = useState(employee?.department || "");
  const [position, setPosition] = useState(employee?.position || "");
  const [phone, setPhone] = useState(employee?.phone || "");
  const [joinDate, setJoinDate] = useState(employee?.joinDate || "");
  const [darkMode, setDarkMode] = useState(employee?.darkMode ?? true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [profileMsg, setProfileMsg] = useState(null);
  const [passwordMsg, setPasswordMsg] = useState(null);

  const handleSaveProfile = async () => {
    setProfileMsg(null);
    try {
      const response = await fetch(apiUrl("/employee/profile/update"), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("employeeToken")}`,
        },
        body: JSON.stringify({ name, email, department, position, phone, joinDate, darkMode }),
      });

      const data = await response.json();

      if (!response.ok) {
        setProfileMsg({ type: "error", text: data?.message || "Update failed" });
        return;
      }

      localStorage.setItem("employee", JSON.stringify(data || {}));
      setProfileMsg({ type: "success", text: "Profile updated successfully" });
    } catch (error) {
      console.error(error);
      setProfileMsg({ type: "error", text: "Something went wrong" });
    }
  };

  const handleChangePassword = async () => {
    setPasswordMsg(null);

    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "New passwords do not match" });
      return;
    }

    try {
      const response = await fetch(apiUrl("/employee/profile/change-password"), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("employeeToken")}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setPasswordMsg({ type: "error", text: data?.message || "Password change failed" });
        return;
      }

      setPasswordMsg({ type: "success", text: "Password changed successfully" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error(error);
      setPasswordMsg({ type: "error", text: "Something went wrong" });
    }
  };

  return (
    <Box m="1.5rem 2.5rem">
      <Box mb="2rem">
        <Typography variant="h2" fontWeight="bold">
          Settings
        </Typography>
        <Typography color={theme.palette.secondary[300]} mt="0.5rem">
          Manage your account preferences
        </Typography>
      </Box>

      <Card
        sx={{
          backgroundColor: theme.palette.background.alt,
          borderRadius: "1.5rem",
          maxWidth: "1000px",
        }}
      >
        <CardContent sx={{ p: "2rem" }}>
          {/* PROFILE SETTINGS */}
          <Typography variant="h4" fontWeight="bold" mb="1.5rem">
            Profile Information
          </Typography>

          {profileMsg && (
            <Alert severity={profileMsg.type} sx={{ mb: "1rem" }}>
              {profileMsg.text}
            </Alert>
          )}

          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(280px, 1fr))"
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
            <TextField
              label="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              fullWidth
            />
            <TextField
              label="Position / Job Title"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              fullWidth
            />
            <TextField
              label="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              fullWidth
            />
            <TextField
              type="date"
              label="Join Date"
              value={joinDate}
              onChange={(e) => setJoinDate(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          {/* DARK MODE */}
          <Box
            mt="2rem"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography variant="h6">Dark Mode</Typography>
              <Typography color={theme.palette.secondary[300]}>
                Enable dark theme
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

          <Box mt="2rem">
            <Button
              variant="contained"
              onClick={handleSaveProfile}
              sx={{ px: "2rem", py: "0.8rem", borderRadius: "10px" }}
            >
              Save Changes
            </Button>
          </Box>

          <Divider sx={{ my: "2rem" }} />

          {/* CHANGE PASSWORD */}
          <Typography variant="h4" fontWeight="bold" mb="1.5rem">
            Change Password
          </Typography>

          {passwordMsg && (
            <Alert severity={passwordMsg.type} sx={{ mb: "1rem" }}>
              {passwordMsg.text}
            </Alert>
          )}

          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(280px, 1fr))"
            gap="1.5rem"
          >
            <TextField
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              fullWidth
            />
            <TextField
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              fullWidth
            />
            <TextField
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              fullWidth
            />
          </Box>

          <Box mt="2rem">
            <Button
              variant="contained"
              color="secondary"
              onClick={handleChangePassword}
              sx={{ px: "2rem", py: "0.8rem", borderRadius: "10px" }}
            >
              Change Password
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EmployeeSettings;
