import React from "react";
import {
  Box,
  Typography,
  useTheme,
  Card,
  CardContent,
  Avatar,
  Divider,
} from "@mui/material";
import {
  EmailOutlined,
  BadgeOutlined,
  BusinessOutlined,
  PhoneOutlined,
  CalendarTodayOutlined,
} from "@mui/icons-material";

const EmployeeProfile = () => {
  const theme = useTheme();
  const employee = JSON.parse(localStorage.getItem("employee") || "{}");

  const details = [
    {
      icon: <EmailOutlined />,
      label: "Email Address",
      value: employee?.email || "—",
    },
    {
      icon: <BadgeOutlined />,
      label: "Position",
      value: employee?.position || "—",
    },
    {
      icon: <BusinessOutlined />,
      label: "Department",
      value: employee?.department || "—",
    },
    {
      icon: <PhoneOutlined />,
      label: "Phone",
      value: employee?.phone || "—",
    },
    {
      icon: <CalendarTodayOutlined />,
      label: "Join Date",
      value: employee?.joinDate || "—",
    },
  ];

  return (
    <Box m="1.5rem 2.5rem">
      {/* PAGE HEADER */}
      <Box mb="2rem">
        <Typography variant="h2" fontWeight="bold">
          My Profile
        </Typography>
        <Typography color={theme.palette.secondary[300]} mt="0.5rem">
          Your employee account information
        </Typography>
      </Box>

      {/* PROFILE CARD */}
      <Card
        sx={{
          backgroundColor: theme.palette.background.alt,
          borderRadius: "1.5rem",
          overflow: "hidden",
          maxWidth: "950px",
        }}
      >
        {/* BANNER */}
        <Box
          height="140px"
          sx={{
            background: "linear-gradient(90deg, #1b5e20, #2e7d32)",
          }}
        />

        <CardContent sx={{ mt: "-70px", px: "2rem", pb: "2rem" }}>
          {/* AVATAR + NAME */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap="2rem"
          >
            <Box display="flex" alignItems="center" gap="1.5rem">
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: "3rem",
                  border: "4px solid white",
                  backgroundColor: theme.palette.secondary[300],
                  color: theme.palette.primary[600],
                  fontWeight: "bold",
                }}
              >
                {employee?.name?.charAt(0) || "E"}
              </Avatar>

              <Box>
                <Typography variant="h3" fontWeight="bold">
                  {employee?.name || "Employee"}
                </Typography>
                <Typography color={theme.palette.secondary[300]} mt="0.5rem">
                  {employee?.position || "Employee"} •{" "}
                  {employee?.department || ""}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: "2rem" }} />

          {/* DETAIL CARDS */}
          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
            gap="1.5rem"
          >
            {details.map((item) => (
              <Card
                key={item.label}
                sx={{
                  backgroundColor: theme.palette.primary.light,
                  borderRadius: "1rem",
                }}
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap="1rem" mb="1rem">
                    {item.icon}
                    <Typography variant="h6" fontWeight="bold">
                      {item.label}
                    </Typography>
                  </Box>
                  <Typography>{item.value}</Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EmployeeProfile;
