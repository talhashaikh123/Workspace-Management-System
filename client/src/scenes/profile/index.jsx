import React from "react";

import {
  Box,
  Typography,
  useTheme,
  Card,
  CardContent,
  Avatar,
  Button,
  Divider,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";

import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

const Profile = () => {

  const theme = useTheme();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <Box m="1.5rem 2.5rem">

      {/* PAGE HEADER */}
      <Box mb="2rem">

        <Typography
          variant="h2"
          fontWeight="bold"
        >
          My Profile
        </Typography>

        <Typography
          color={theme.palette.secondary[300]}
          mt="0.5rem"
        >
          Manage your account information and workspace details
        </Typography>

      </Box>

      {/* MAIN PROFILE CARD */}
      <Card
        sx={{
          backgroundColor:
            theme.palette.background.alt,
          borderRadius: "1.5rem",
          overflow: "hidden",
          maxWidth: "950px",
        }}
      >

        {/* TOP BANNER */}
        <Box
          height="140px"
          sx={{
            background:
              "linear-gradient(90deg, #1a237e, #283593)",
          }}
        />

        <CardContent
          sx={{
            mt: "-70px",
            px: "2rem",
            pb: "2rem",
          }}
        >

          {/* PROFILE HEADER */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap="2rem"
          >

            <Box
              display="flex"
              alignItems="center"
              gap="1.5rem"
            >

              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  fontSize: "3rem",
                  border: "4px solid white",
                  backgroundColor:
                    theme.palette.primary[500],
                }}
              >
                {user?.name?.charAt(0)}
              </Avatar>

              <Box>

                <Typography
                  variant="h3"
                  fontWeight="bold"
                >
                  {user?.name}
                </Typography>

                <Typography
                  color={theme.palette.secondary[300]}
                  mt="0.5rem"
                >
                  Workspace Administrator
                </Typography>

              </Box>

            </Box>

            <Button
              variant="contained"
              startIcon={<EditOutlinedIcon />}
              sx={{
                borderRadius: "10px",
                px: "1.5rem",
                py: "0.7rem",
              }}
            >
              Edit Profile
            </Button>

          </Box>

          <Divider
            sx={{
              my: "2rem",
            }}
          />

          {/* PROFILE DETAILS */}
          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
            gap="1.5rem"
          >

            <Card
              sx={{
                backgroundColor:
                  theme.palette.primary.light,
                borderRadius: "1rem",
              }}
            >
              <CardContent>

                <Box
                  display="flex"
                  alignItems="center"
                  gap="1rem"
                  mb="1rem"
                >

                  <EmailOutlinedIcon />

                  <Typography
                    variant="h5"
                    fontWeight="bold"
                  >
                    Email Address
                  </Typography>

                </Box>

                <Typography>
                  {user?.email}
                </Typography>

              </CardContent>
            </Card>

            <Card
              sx={{
                backgroundColor:
                  theme.palette.primary.light,
                borderRadius: "1rem",
              }}
            >
              <CardContent>

                <Box
                  display="flex"
                  alignItems="center"
                  gap="1rem"
                  mb="1rem"
                >

                  <BadgeOutlinedIcon />

                  <Typography
                    variant="h5"
                    fontWeight="bold"
                  >
                    User Role
                  </Typography>

                </Box>

                <Typography>
                  Administrator
                </Typography>

              </CardContent>
            </Card>

            <Card
              sx={{
                backgroundColor:
                  theme.palette.primary.light,
                borderRadius: "1rem",
              }}
            >
              <CardContent>

                <Box
                  display="flex"
                  alignItems="center"
                  gap="1rem"
                  mb="1rem"
                >

                  <WorkspacePremiumOutlinedIcon />

                  <Typography
                    variant="h5"
                    fontWeight="bold"
                  >
                    Workspace Access
                  </Typography>

                </Box>

                <Typography>
                  Full Access
                </Typography>

              </CardContent>
            </Card>

          </Box>

        </CardContent>

      </Card>

    </Box>
  );
};

export default Profile;