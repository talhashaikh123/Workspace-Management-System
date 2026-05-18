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
} from "@mui/material";

import Header from "components/Header";

const DailyReports = () => {

  const theme = useTheme();

  const isNonMobile =
    useMediaQuery("(min-width:1000px)");

  const [reportData,
    setReportData] =
      useState(null);

  // FETCH DAILY REPORT
  const fetchDailyReport =
    async () => {

      try {

        const response = await fetch(
          apiUrl("/report/daily"),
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

    fetchDailyReport();

  }, []);

  if (!reportData) {

    return (
      <Box m="2rem">
        Loading...
      </Box>
    );
  }
  const recentActivities = Array.isArray(
    reportData.recentActivities
  )
    ? reportData.recentActivities
    : [];

  return (
    <Box m="1.5rem 2.5rem">

      <Header
        title="DAILY REPORTS"
        subtitle="Track workspace productivity and daily operational performance."
      />

      {/* STATS */}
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

        {/* TASKS CREATED */}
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
              Tasks Created Today
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.tasksCreated
              }
            </Typography>

          </CardContent>

        </Card>

        {/* COMPLETED TASKS */}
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
              Completed Tasks
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.completedTasks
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
              Workspace Activities
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.activities
              }
            </Typography>

          </CardContent>

        </Card>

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
              Projects Created
            </Typography>

            <Typography
              variant="h2"
              fontWeight="bold"
              mt="1rem"
            >
              {
                reportData.projectsCreated
              }
            </Typography>

          </CardContent>

        </Card>

      </Box>

      {/* RECENT ACTIVITY */}
      <Card
        sx={{
          backgroundColor:
            theme.palette.background.alt,

          borderRadius: "1rem",

          mt: "2rem",

          p: "1rem",
        }}
      >

        <CardContent>

          <Typography
            variant="h4"
            fontWeight="bold"
            mb="1.5rem"
          >
            Recent Workspace Activity
          </Typography>

          {recentActivities.length ===
          0 ? (

            <Typography>
              No activity recorded today.
            </Typography>

          ) : (

            recentActivities.map(
              (activity) => (

                <Box
                  key={activity._id}
                  mb="1rem"
                >

                  <Typography
                    fontWeight="bold"
                  >
                    {activity.user}
                  </Typography>

                  <Typography
                    color={
                      theme.palette.secondary[300]
                    }
                  >
                    {activity.action}
                  </Typography>

                  <Typography
                    variant="body2"

                    sx={{
                      mt: "0.4rem",
                    }}
                  >
                    {new Date(
                      activity.createdAt
                    ).toLocaleString()}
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
  );
};

export default DailyReports;
