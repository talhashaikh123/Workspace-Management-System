import React, {
  useEffect,
  useState,
} from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  useTheme,
  useMediaQuery,
  LinearProgress,
} from "@mui/material";

import Header from "components/Header";

const MonthlyReports = () => {

  const theme = useTheme();

  const isNonMobile =
    useMediaQuery("(min-width:1000px)");

  const [reportData,
    setReportData] =
      useState(null);

  // FETCH MONTHLY REPORT
  const fetchMonthlyReport =
    async () => {

      try {

        const response = await fetch(
          apiUrl("/report/monthly"),
          {
            headers: {
              Authorization:
                `Bearer ${localStorage.getItem(
                  "token"
                )}`,
            },
          }
        );

        const data =
          await response.json();

        setReportData(data || {});

      } catch (error) {

        console.error(error);
      }
    };

  useEffect(() => {

    fetchMonthlyReport();

  }, []);

  if (!reportData) {

    return (
      <Box m="2rem">
        Loading...
      </Box>
    );
  }

  // PRODUCTIVITY RATE
  const productivityRate =
    (reportData.monthlyTasks || 0) > 0
      ? (
          (reportData.completedTasks || 0) /
          reportData.monthlyTasks
        ) * 100
      : 0;
  const recentProjects = Array.isArray(
    reportData.recentProjects
  )
    ? reportData.recentProjects
    : [];

  return (
    <Box m="1.5rem 2.5rem">

      <Header
        title="MONTHLY REPORTS"
        subtitle="Analyze long-term workspace productivity and operational growth."
      />

      {/* TOP STATS */}
      <Box
        mt="20px"

        display="grid"

        gridTemplateColumns="repeat(4, minmax(0, 1fr))"

        rowGap="20px"

        columnGap="1.33%"

        sx={{
          "& > div": {
            gridColumn:
              isNonMobile
                ? undefined
                : "span 4",
          },
        }}
      >

        {/* PROJECTS */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >

          <CardContent>

            <Typography
              color={
                theme.palette.secondary[300]
              }
            >
              Monthly Projects
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.monthlyProjects
              }
            </Typography>

          </CardContent>

        </Card>

        {/* TASKS */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >

          <CardContent>

            <Typography
              color={
                theme.palette.secondary[300]
              }
            >
              Monthly Tasks
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.monthlyTasks
              }
            </Typography>

          </CardContent>

        </Card>

        {/* ACTIVITIES */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >

          <CardContent>

            <Typography
              color={
                theme.palette.secondary[300]
              }
            >
              Monthly Activities
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.monthlyActivities
              }
            </Typography>

          </CardContent>

        </Card>

        {/* HIGH PRIORITY */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >

          <CardContent>

            <Typography
              color={
                theme.palette.secondary[300]
              }
            >
              High Priority Tasks
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.highPriorityTasks
              }
            </Typography>

          </CardContent>

        </Card>

      </Box>

      {/* LOWER SECTION */}
      <Box
        mt="2rem"

        display="grid"

        gridTemplateColumns="repeat(2, 1fr)"

        gap="2rem"
      >

        {/* PRODUCTIVITY */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",

            p: "1rem",
          }}
        >

          <CardContent>

            <Typography
              variant="h4"
              fontWeight="bold"
              mb="1.5rem"
            >
              Team Productivity
            </Typography>

            <Typography
              variant="h2"
              mb="1rem"
            >
              {productivityRate.toFixed(0)}
              %
            </Typography>

            <LinearProgress
              variant="determinate"

              value={productivityRate}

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
              Based on completed monthly tasks.
            </Typography>

          </CardContent>

        </Card>

        {/* RECENT PROJECTS */}
        <Card
          sx={{
            backgroundColor:
              theme.palette.background.alt,

            borderRadius: "1rem",

            p: "1rem",
          }}
        >

          <CardContent>

            <Typography
              variant="h4"
              fontWeight="bold"
              mb="1.5rem"
            >
              Recent Projects
            </Typography>

            {recentProjects.length ===
            0 ? (

              <Typography>
                No projects this month.
              </Typography>

            ) : (

              recentProjects.map(
                (project) => (

                  <Box
                    key={project._id}
                    mb="1rem"
                  >

                    <Typography
                      fontWeight="bold"
                    >
                      {project.title}
                    </Typography>

                    <Typography
                      color={
                        theme.palette.secondary[300]
                      }
                    >
                      {project.status}
                    </Typography>

                    <Divider
                      sx={{
                        mt: "1rem",
                      }}
                    />

                  </Box>

                )
              )

            )}

          </CardContent>

        </Card>

      </Box>

    </Box>
  );
};

export default MonthlyReports;
