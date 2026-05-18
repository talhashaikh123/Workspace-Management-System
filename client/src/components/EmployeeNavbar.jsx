import React, { useState } from "react";
import {
  Menu as MenuIcon,
  ArrowDropDownOutlined,
  PersonOutlined,
  LogoutOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import FlexBetween from "components/FlexBetween";
import NotificationPanel from "components/NotificationPanel";
import {
  AppBar,
  Button,
  Box,
  Typography,
  IconButton,
  Toolbar,
  Menu,
  MenuItem,
  Avatar,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const EmployeeNavbar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const employee = JSON.parse(localStorage.getItem("employee") || "{}");

  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("employeeToken");
    localStorage.removeItem("employee");
    navigate("/employee/login");
  };

  return (
    <AppBar
      sx={{
        position: "static",
        background: "none",
        boxShadow: "none",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* LEFT — HAMBURGER */}
        <FlexBetween>
          <IconButton onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <MenuIcon />
          </IconButton>
        </FlexBetween>

        {/* RIGHT — NOTIFICATIONS + PROFILE DROPDOWN */}
        <FlexBetween gap="1.5rem">
          <NotificationPanel isEmployee={true} />
          <Button
            onClick={handleClick}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textTransform: "none",
              gap: "1rem",
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: "1rem",
                backgroundColor: theme.palette.secondary[300],
                color: theme.palette.primary[600],
                fontWeight: "bold",
              }}
            >
              {employee?.name?.charAt(0) || "E"}
            </Avatar>

            <Box textAlign="left">
              <Typography
                fontWeight="bold"
                fontSize="0.85rem"
                sx={{ color: theme.palette.secondary[100] }}
              >
                {employee?.name || "Employee"}
              </Typography>
              <Typography
                fontSize="0.75rem"
                sx={{ color: theme.palette.secondary[300] }}
              >
                {employee?.position || "Employee"}
              </Typography>
            </Box>

            <ArrowDropDownOutlined
              sx={{ color: theme.palette.secondary[300], fontSize: "25px" }}
            />
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={isOpen}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          >
            <MenuItem
              onClick={() => {
                navigate("/employee/profile");
                handleClose();
              }}
            >
              <PersonOutlined sx={{ mr: 1 }} />
              My Profile
            </MenuItem>

            <MenuItem
              onClick={() => {
                navigate("/employee/settings");
                handleClose();
              }}
            >
              <SettingsOutlined sx={{ mr: 1 }} />
              Settings
            </MenuItem>

            <MenuItem
              onClick={() => {
                handleLogout();
                handleClose();
              }}
            >
              <LogoutOutlined sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </FlexBetween>
      </Toolbar>
    </AppBar>
  );
};

export default EmployeeNavbar;
