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

import {
  WarningAmberOutlined,
  CheckCircleOutlined,
  ErrorOutlineOutlined,
} from "@mui/icons-material";

import Header from "components/Header";

const Insights = () => {
  const theme = useTheme();

  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [insightData, setInsightData] = useState(null);

  // FETCH INSIGHTS
  const fetchInsights = async () => {
    try {
      const response = await fetch(apiUrl("/insight/all"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      setInsightData(data || {});
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  if (!insightData) {
    return <Box m="2rem">Loading...</Box>;
  }
  const insights = Array.isArray(insightData.insights) ? insightData.insights : [];

  // ICONS
  const getInsightIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircleOutlined color="success" />;

      case "warning":
        return <WarningAmberOutlined color="warning" />;

      case "error":
        return <ErrorOutlineOutlined color="error" />;

      default:
        return null;
    }
  };

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="SMART INSIGHTS"
        subtitle="AI-inspired operational intelligence and workspace recommendations."
      />

      {/* TOP ANALYTICS */}
      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(3, minmax(0, 1fr))"
        rowGap="20px"
        columnGap="1.33%"
        sx={{
          "& > div": {
            gridColumn: isNonMobile ? undefined : "span 3",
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
              {insightData.totalProjects}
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
              {insightData.totalTasks}
            </Typography>
          </CardContent>
        </Card>

        {/* PRODUCTIVITY */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,

            borderRadius: "1rem",
          }}
        >
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>
              Productivity Score
            </Typography>

            <Typography variant="h2" fontWeight="bold" mt="1rem">
              {insightData.productivity}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={Number(insightData.productivity)}
              sx={{
                mt: "1rem",
                height: 10,
                borderRadius: 5,
              }}
            />
          </CardContent>
        </Card>
      </Box>

      {/* INSIGHT CARDS */}
      <Box mt="2rem" display="flex" flexDirection="column" gap="1.5rem">
        {insights.map((insight, index) => (
          <Card
            key={index}
            sx={{
              backgroundColor: theme.palette.background.alt,

              borderRadius: "1rem",

              borderLeft:
                insight.type === "success"
                  ? "5px solid #4caf50"
                  : insight.type === "warning"
                    ? "5px solid #ff9800"
                    : "5px solid #f44336",
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" gap="1rem">
                {getInsightIcon(insight.type)}

                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    {insight.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: "0.5rem",
                    }}
                  >
                    {insight.message}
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

export default Insights;
