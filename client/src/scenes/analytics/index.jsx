import React, { useEffect, useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import Header from "components/Header";

const Overview = () => {
  const theme = useTheme();

  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [overviewData, setOverviewData] = useState(null);

  // FETCH OVERVIEW
  const fetchOverview = async () => {
    try {
      const response = await fetch(apiUrl("/overview/all"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      setOverviewData(data || {});
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (!overviewData) {
    return <Box m="2rem">Loading...</Box>;
  }

  // COMPLETION RATE
  const completionRate =
    (overviewData.totalProjects || 0) > 0
      ? ((overviewData.completedProjects || 0) / overviewData.totalProjects) * 100
      : 0;

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="EXECUTIVE OVERVIEW"
        subtitle="Strategic workspace visibility and operational performance summary."
      />

      {/* KPI GRID */}
      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(4, minmax(0, 1fr))"
        rowGap="20px"
        columnGap="1.33%"
        sx={{
          "& > div": {
            gridColumn: isNonMobile ? undefined : "span 4",
          },
        }}
      >
        {/* PROJECTS */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>
              Total Projects
            </Typography>

            <Typography variant="h2" fontWeight="bold" mt="1rem">
              {overviewData.totalProjects}
            </Typography>
          </CardContent>
        </Card>

        {/* TASKS */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>
              Total Tasks
            </Typography>

            <Typography variant="h2" fontWeight="bold" mt="1rem">
              {overviewData.totalTasks}
            </Typography>
          </CardContent>
        </Card>

        {/* MEMBERS */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>
              Team Members
            </Typography>

            <Typography variant="h2" fontWeight="bold" mt="1rem">
              {overviewData.totalMembers}
            </Typography>
          </CardContent>
        </Card>

        {/* ACTIVITIES */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>
              Workspace Activity
            </Typography>

            <Typography variant="h2" fontWeight="bold" mt="1rem">
              {overviewData.totalActivities}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* LOWER GRID */}
      <Box
        mt="2rem"
        display="grid"
        gridTemplateColumns="repeat(2, 1fr)"
        gap="2rem"
      >
        {/* PRODUCTIVITY */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",

            p: "1rem",
          }}
        >
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">
              Workspace Productivity
            </Typography>

            <Typography variant="h2" mb="1rem">
              {overviewData.productivity}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={Number(overviewData.productivity)}
              sx={{
                height: 12,
                borderRadius: 5,
              }}
            />

            <Typography
              sx={{
                mt: "1rem",
              }}
            >
              Based on completed task performance.
            </Typography>
          </CardContent>
        </Card>

        {/* WORKSPACE HEALTH */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",

            p: "1rem",
          }}
        >
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">
              Workspace Health
            </Typography>

            <Typography variant="h2" mb="1rem">
              {overviewData.workspaceHealth}
            </Typography>

            <Typography>
              Project completion rate: {completionRate.toFixed(0)}%
            </Typography>

            <Typography
              sx={{
                mt: "1rem",
              }}
            >
              Completed Projects: {overviewData.completedProjects}
            </Typography>

            <Typography
              sx={{
                mt: "0.5rem",
              }}
            >
              Completed Tasks: {overviewData.completedTasks}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Overview;
