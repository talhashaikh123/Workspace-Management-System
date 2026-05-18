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
  CheckCircleOutlined,
  AssignmentOutlined,
  TrendingUpOutlined,
  PriorityHighOutlined,
} from "@mui/icons-material";
import Header from "components/Header";

const EmployeePerformance = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const response = await fetch(apiUrl("/employee/dashboard/stats"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("employeeToken")}`,
        },
      });
      const data = await response.json();
      setStats(data || {});
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) {
    return <Box m="2rem">Loading...</Box>;
  }

  const completionRate =
    (stats.totalTasks || 0) > 0
      ? Math.round(((stats.completedTasks || 0) / stats.totalTasks) * 100)
      : 0;

  const statCards = [
    {
      label: "Total Tasks Assigned",
      value: stats.totalTasks,
      icon: <AssignmentOutlined sx={{ fontSize: "2rem" }} />,
    },
    {
      label: "Tasks Completed",
      value: stats.completedTasks,
      icon: <CheckCircleOutlined sx={{ fontSize: "2rem", color: "#4caf50" }} />,
    },
    {
      label: "Efficiency Score",
      value: `${stats.efficiency}%`,
      icon: <TrendingUpOutlined sx={{ fontSize: "2rem", color: "#1976d2" }} />,
    },
    {
      label: "High Priority Tasks",
      value: stats.highPriorityTasks,
      icon: <PriorityHighOutlined sx={{ fontSize: "2rem", color: "#f44336" }} />,
    },
  ];

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="MY PERFORMANCE"
        subtitle="Track your productivity, task completion, and efficiency."
      />

      {/* STAT CARDS */}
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
        {statCards.map((card) => (
          <Card
            key={card.label}
            sx={{
              backgroundColor: theme.palette.background.alt,
              borderRadius: "1rem",
            }}
          >
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography color={theme.palette.secondary[300]}>
                  {card.label}
                </Typography>
                {card.icon}
              </Box>
              <Typography variant="h2" fontWeight="bold" mt="1rem">
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* EFFICIENCY BREAKDOWN */}
      <Box
        mt="2rem"
        display="grid"
        gridTemplateColumns={isNonMobile ? "1fr 1fr" : "1fr"}
        gap="2rem"
      >
        {/* EFFICIENCY BAR */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,
            borderRadius: "1rem",
            p: "1rem",
          }}
        >
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">
              Efficiency Score
            </Typography>

            <Typography variant="h2" mb="1rem">
              {stats.efficiency}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={stats.efficiency}
              sx={{ height: 14, borderRadius: 5 }}
            />

            <Typography
              mt="1rem"
              color={theme.palette.secondary[300]}
              variant="body2"
            >
              {stats.efficiency >= 70
                ? "Great work! You are performing above expectations."
                : stats.efficiency >= 40
                ? "You are making progress. Keep pushing forward."
                : "Focus on completing your assigned tasks to improve your score."}
            </Typography>
          </CardContent>
        </Card>

        {/* TASK COMPLETION RATE */}
        <Card
          sx={{
            backgroundColor: theme.palette.background.alt,
            borderRadius: "1rem",
            p: "1rem",
          }}
        >
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">
              Task Completion Rate
            </Typography>

            <Typography variant="h2" mb="1rem">
              {completionRate}%
            </Typography>

            <LinearProgress
              variant="determinate"
              value={completionRate}
              color="success"
              sx={{ height: 14, borderRadius: 5 }}
            />

            <Box mt="2rem" display="flex" flexDirection="column" gap="0.8rem">
              {[
                { label: "Todo", value: stats.todoTasks },
                { label: "In Progress", value: stats.inProgressTasks },
                { label: "In Review", value: stats.reviewTasks },
                { label: "Completed", value: stats.completedTasks },
              ].map((item) => (
                <Box
                  key={item.label}
                  display="flex"
                  justifyContent="space-between"
                >
                  <Typography color={theme.palette.secondary[300]}>
                    {item.label}
                  </Typography>
                  <Typography fontWeight="bold">{item.value}</Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default EmployeePerformance;
