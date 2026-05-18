import React, { useEffect, useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  useTheme,
} from "@mui/material";

import Header from "components/Header";

const Activity = () => {
  const theme = useTheme();

  const [activities, setActivities] = useState([]);

  // FETCH ACTIVITIES
  const fetchActivities = async () => {
    try {
      const response = await fetch(apiUrl("/activity/all"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      setActivities(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setActivities([]);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="ACTIVITY"
        subtitle="Workspace activity timeline and recent updates."
      />

      <Box mt="2rem" display="flex" flexDirection="column" gap="1.5rem">
        {(activities || []).map((activity) => (
          <Card
            key={activity._id}
            sx={{
              backgroundColor: theme.palette.background.alt,

              borderRadius: "1rem",

              borderLeft: `5px solid ${theme.palette.primary.main}`,
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" gap="1rem">
                {/* AVATAR */}
                <Avatar
                  sx={{
                    width: 50,
                    height: 50,
                  }}
                >
                  {activity.user?.charAt(0)}
                </Avatar>

                {/* CONTENT */}
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    {activity.user}
                  </Typography>

                  <Typography
                    sx={{
                      mt: "0.3rem",
                    }}
                  >
                    {activity.action}
                  </Typography>

                  <Typography
                    variant="body2"
                    color={theme.palette.secondary[300]}
                    sx={{
                      mt: "0.5rem",
                    }}
                  >
                    {new Date(activity.createdAt).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Activity;
