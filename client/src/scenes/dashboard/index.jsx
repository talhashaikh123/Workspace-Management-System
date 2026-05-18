import React, { useEffect, useState, useCallback } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  LinearProgress,
  Chip,
  Badge,
  Button,
} from "@mui/material";
import {
  HourglassEmptyOutlined,
  PeopleOutlined,
  AssignmentOutlined,
  PlayArrowOutlined,
} from "@mui/icons-material";
import Header from "components/Header";
import { useNavigate } from "react-router-dom";

const priorityColor = (p) =>
  p === "High" ? "#f44336" : p === "Medium" ? "#ff9800" : "#4caf50";

const statusChipColor = (s) => {
  switch (s) {
    case "Completed": return "success";
    case "In Progress": return "warning";
    case "Review": return "info";
    case "Paused": return "default";
    default: return "primary";
  }
};

const Dashboard = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:1000px)");
  const navigate = useNavigate();

  const [analytics, setAnalytics] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [liveTasks, setLiveTasks] = useState([]);

  const token = localStorage.getItem("token");

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/analytics/overview"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAnalytics(data || {});
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  const fetchPendingCount = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/employee/approval/pending"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPendingCount(Array.isArray(data) ? data.length : 0);
    } catch (err) {
      console.error(err);
      setPendingCount(0);
    }
  }, [token]);

  const fetchLiveTasks = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/task/monitor"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setLiveTasks(Array.isArray(data) ? data.slice(0, 8) : []);
    } catch (err) {
      console.error(err);
      setLiveTasks([]);
    }
  }, [token]);

  useEffect(() => {
    fetchAnalytics();
    fetchPendingCount();
    fetchLiveTasks();

    // POLL every 20 seconds
    const interval = setInterval(() => {
      fetchAnalytics();
      fetchPendingCount();
      fetchLiveTasks();
    }, 20000);

    return () => clearInterval(interval);
  }, [fetchAnalytics, fetchPendingCount, fetchLiveTasks]);

  if (!analytics) {
    return <Box m="2rem">Loading...</Box>;
  }

  const completionRate =
    (analytics.totalProjects || 0) > 0
      ? ((analytics.completedProjects || 0) / analytics.totalProjects) * 100
      : 0;

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="WORKSPACE DASHBOARD"
        subtitle="Monitor projects, employees, and live task activity."
      />

      {/* PENDING EMPLOYEE ALERT */}
      {pendingCount > 0 && (
        <Card
          sx={{
            backgroundColor: "#ff9800",
            borderRadius: "1rem",
            mb: "1.5rem",
            cursor: "pointer",
          }}
          onClick={() => navigate("/employees")}
        >
          <CardContent sx={{ display: "flex", alignItems: "center", gap: "1rem", py: "1rem !important" }}>
            <HourglassEmptyOutlined sx={{ color: "white", fontSize: "2rem" }} />
            <Box flex={1}>
              <Typography fontWeight="bold" color="white">
                {pendingCount} Pending Employee Request{pendingCount > 1 ? "s" : ""}
              </Typography>
              <Typography variant="caption" color="rgba(255,255,255,0.85)">
                Click to review and approve
              </Typography>
            </Box>
            <Button variant="outlined" size="small" sx={{ color: "white", borderColor: "white" }}>
              Review
            </Button>
          </CardContent>
        </Card>
      )}

      {/* KPI CARDS */}
      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(4, minmax(0, 1fr))"
        rowGap="20px"
        columnGap="1.33%"
        sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" } }}
      >
        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}>
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>Total Projects</Typography>
            <Typography variant="h2" fontWeight="bold" mt="1rem">{analytics.totalProjects}</Typography>
          </CardContent>
        </Card>

        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}>
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>Completed Projects</Typography>
            <Typography variant="h2" fontWeight="bold" mt="1rem">{analytics.completedProjects}</Typography>
          </CardContent>
        </Card>

        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Typography color={theme.palette.secondary[300]}>Team Members</Typography>
              <PeopleOutlined sx={{ color: theme.palette.secondary[300] }} />
            </Box>
            <Typography variant="h2" fontWeight="bold" mt="1rem">{analytics.totalMembers}</Typography>
          </CardContent>
        </Card>

        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}>
          <CardContent>
            <Typography color={theme.palette.secondary[300]}>Workspace Activity</Typography>
            <Typography variant="h2" fontWeight="bold" mt="1rem">{analytics.totalActivities}</Typography>
          </CardContent>
        </Card>
      </Box>

      {/* PROGRESS + INSIGHTS */}
      <Box mt="2rem" display="grid" gridTemplateColumns={isNonMobile ? "1fr 1fr" : "1fr"} gap="2rem">
        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "1rem" }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">Project Completion Rate</Typography>
            <Typography variant="h2" mb="1rem">{completionRate.toFixed(0)}%</Typography>
            <LinearProgress variant="determinate" value={completionRate} sx={{ height: 12, borderRadius: 5 }} />
          </CardContent>
        </Card>

        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "1rem" }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">Workspace Insights</Typography>
            <Typography sx={{ mb: "1rem" }}>
              Your workspace has <strong>{analytics.totalProjects}</strong> active projects and{" "}
              <strong>{analytics.totalMembers}</strong> team members collaborating.
            </Typography>
            <Typography>
              Total recorded activities: <strong>{analytics.totalActivities}</strong>
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* LIVE TASK MONITOR */}
      <Box mt="2rem">
        <Box display="flex" justifyContent="space-between" alignItems="center" mb="1rem">
          <Typography variant="h4" fontWeight="bold">
            Live Task Monitor
          </Typography>
          <Box display="flex" alignItems="center" gap="0.5rem">
            <PlayArrowOutlined sx={{ color: "#4caf50", fontSize: "1rem" }} />
            <Typography variant="caption" color={theme.palette.secondary[300]}>
              Auto-refreshes every 20s
            </Typography>
          </Box>
        </Box>

        {(liveTasks?.length || 0) === 0 ? (
          <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "1.5rem", textAlign: "center" }}>
            <Typography color={theme.palette.secondary[300]}>No employee tasks yet.</Typography>
          </Card>
        ) : (
          <Box display="flex" flexDirection="column" gap="0.8rem">
            {(liveTasks || []).map((task) => (
              <Card
                key={task._id}
                sx={{
                  backgroundColor: theme.palette.background.alt,
                  borderRadius: "0.8rem",
                  borderLeft: task.isRunning ? "4px solid #4caf50" : "4px solid transparent",
                }}
              >
                <CardContent sx={{ py: "0.8rem !important" }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="0.5rem">
                    <Box display="flex" alignItems="center" gap="1rem">
                      {task.isRunning && (
                        <Box
                          width="10px"
                          height="10px"
                          borderRadius="50%"
                          backgroundColor="#4caf50"
                          sx={{ animation: "pulse 1.5s infinite" }}
                        />
                      )}
                      <Box>
                        <Typography fontWeight="bold">{task.title}</Typography>
                        <Typography variant="caption" color={theme.palette.secondary[300]}>
                          {task.assignedToEmployee?.name || "Unassigned"} •{" "}
                          {task.assignedToEmployee?.department || ""}
                        </Typography>
                      </Box>
                    </Box>

                    <Box display="flex" alignItems="center" gap="0.8rem">
                      <Box
                        px="0.6rem"
                        py="0.15rem"
                        borderRadius="20px"
                        fontSize="0.75rem"
                        color="white"
                        backgroundColor={priorityColor(task.priority)}
                      >
                        {task.priority}
                      </Box>
                      <Chip label={task.status} color={statusChipColor(task.status)} size="small" />
                      {task.dueDate && (
                        <Typography variant="caption" color={theme.palette.secondary[300]}>
                          Due: {task.dueDate}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Box>

      <style>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </Box>
  );
};

export default Dashboard;
