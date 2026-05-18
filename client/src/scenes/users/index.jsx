import React, { useEffect, useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import Header from "components/Header";

const Users = () => {
  const theme = useTheme();

  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [users, setUsers] = useState([]);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        apiUrl("/user-management/all"),
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      const data = await response.json();

      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setUsers([]);
    }
  };

  // DELETE USER
  const handleDeleteUser = async (id) => {
    try {
      await fetch(apiUrl(`/user-management/${id}`), {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="USERS MANAGEMENT"
        subtitle="Manage workspace members and registered users."
      />

      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(3, minmax(0, 1fr))"
        gap="20px"
        sx={{
          "& > div": {
            gridColumn: isNonMobile ? undefined : "span 3",
          },
        }}
      >
        {(users || []).map((user) => (
          <Card
            key={user._id}
            sx={{
              backgroundColor: theme.palette.background.alt,

              borderRadius: "1rem",

              p: "1rem",
            }}
          >
            <CardContent>
              {/* HEADER */}
              <Box display="flex" alignItems="center" gap="1rem">
                <Avatar
                  sx={{
                    width: 60,
                    height: 60,

                    fontSize: "1.5rem",
                  }}
                >
                  {user.name?.charAt(0)}
                </Avatar>

                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    {user.name}
                  </Typography>

                  <Typography color={theme.palette.secondary[300]}>
                    {user.email}
                  </Typography>
                </Box>
              </Box>

              {/* DETAILS */}
              <Box mt="1.5rem">
                <Chip
                  label={user.role || "Workspace User"}
                  color="primary"
                  sx={{
                    mb: "1rem",
                  }}
                />

                <Typography>
                  Joined: {new Date(user.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              {/* ACTIONS */}
              <Box mt="2rem" display="flex" justifyContent="space-between">
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => handleDeleteUser(user._id)}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Users;
