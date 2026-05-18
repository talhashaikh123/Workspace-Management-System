import React, { useState } from "react";

import {
  Menu as MenuIcon,
  Search,
  ArrowDropDownOutlined,
  PersonOutlined,
  LogoutOutlined,
  SettingsOutlined,
} from "@mui/icons-material";

import FlexBetween from "components/FlexBetween";
import NotificationPanel from "components/NotificationPanel";

import profileImage from "assets/profile.jpeg";

import {
  AppBar,
  Button,
  Box,
  Typography,
  IconButton,
  InputBase,
  Toolbar,
  Menu,
  MenuItem,
  useTheme,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

const Navbar = ({ user, isSidebarOpen, setIsSidebarOpen }) => {
  const theme = useTheme();

  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const isOpen = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <AppBar
      sx={{
        position: "static",
        background: "none",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
        }}
      >
        {/* LEFT SIDE */}
        <FlexBetween>
          <IconButton onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <MenuIcon />
          </IconButton>

          <FlexBetween
            backgroundColor={theme.palette.background.alt}
            borderRadius="9px"
            gap="3rem"
            p="0.1rem 1.5rem"
          >
            <InputBase placeholder="Search..." />

            <IconButton>
              <Search />
            </IconButton>
          </FlexBetween>
        </FlexBetween>

        {/* RIGHT SIDE */}
        <FlexBetween gap="1.5rem">
          <NotificationPanel isEmployee={false} />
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
            {/* PROFILE IMAGE */}
            <Box
              component="img"
              alt="profile"
              src={profileImage}
              height="36px"
              width="36px"
              borderRadius="50%"
              sx={{
                objectFit: "cover",
              }}
            />

            {/* USER INFO */}
            <Box textAlign="left">
              <Typography
                fontWeight="bold"
                fontSize="0.85rem"
                sx={{
                  color: theme.palette.secondary[100],
                }}
              >
                {user?.name || "User"}
              </Typography>

              <Typography
                fontSize="0.75rem"
                sx={{
                  color: theme.palette.secondary[300],
                }}
              >
                {user?.email || "user@email.com"}
              </Typography>
            </Box>

            {/* DROPDOWN ICON */}
            <ArrowDropDownOutlined
              sx={{
                color: theme.palette.secondary[300],

                fontSize: "25px",
              }}
            />
          </Button>

          {/* DROPDOWN MENU */}
          <Menu
            anchorEl={anchorEl}
            open={isOpen}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
          >
            {/* PROFILE */}
            <MenuItem
              onClick={() => {
                navigate("/profile");

                handleClose();
              }}
            >
              <PersonOutlined sx={{ mr: 1 }} />
              My Profile
            </MenuItem>

            {/* SETTINGS */}
            <MenuItem
              onClick={() => {
                navigate("/settings");

                handleClose();
              }}
            >
              <SettingsOutlined sx={{ mr: 1 }} />
              Settings
            </MenuItem>

            {/* LOGOUT */}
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

export default Navbar;
