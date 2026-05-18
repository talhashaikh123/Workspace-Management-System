import React, { useEffect, useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Avatar,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import Header from "components/Header";

const Performance = () => {
  const theme = useTheme();

  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [members, setMembers] = useState([]);

  // FETCH PERFORMANCE
  const fetchPerformance = async () => {
    try {
      const response = await fetch(apiUrl("/performance/all"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      // SORT BY EFFICIENCY
      const sorted = (Array.isArray(data) ? data : []).sort(
        (a, b) => (b?.efficiency || 0) - (a?.efficiency || 0)
      );

      setMembers(sorted);
    } catch (error) {
      console.error(error);
      setMembers([]);
    }
  };

  useEffect(() => {
    fetchPerformance();
  }, []);

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="TEAM PERFORMANCE"
        subtitle="Analyze productivity, efficiency, and operational performance across workspace members."
      />

      {/* LEADERBOARD */}
      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(2, minmax(0, 1fr))"
        gap="20px"
        sx={{
          "& > div": {
            gridColumn: isNonMobile ? undefined : "span 2",
          },
        }}
      >
        {(members || []).map((member, index) => (
          <Card
            key={index}
            sx={{
              backgroundColor: theme.palette.background.alt,

              borderRadius: "1rem",

              p: "1rem",
            }}
          >
            <CardContent>
              {/* HEADER */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box display="flex" alignItems="center" gap="1rem">
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,

                      fontSize: "1.5rem",
                    }}
                  >
                    {member.name?.charAt(0)}
                  </Avatar>

                  <Box>
                    <Typography variant="h5" fontWeight="bold">
                      {member.name}
                    </Typography>

                    <Typography color={theme.palette.secondary[300]}>
                      {member.role}
                    </Typography>
                  </Box>
                </Box>

                {/* RANK */}
                <Typography variant="h3" fontWeight="bold">
                  #{index + 1}
                </Typography>
              </Box>

              {/* STATS */}
              <Box mt="2rem">
                <Typography>Total Tasks: {member.tasks}</Typography>

                <Typography
                  sx={{
                    mt: "0.5rem",
                  }}
                >
                  Completed Tasks: {member.completedTasks}
                </Typography>

                <Typography
                  sx={{
                    mt: "1rem",
                  }}
                >
                  Efficiency: {member.efficiency}%
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={Number(member.efficiency)}
                  sx={{
                    mt: "0.7rem",

                    height: 10,

                    borderRadius: 5,
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Performance;
