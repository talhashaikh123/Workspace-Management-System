import React, { useEffect, useState, useCallback } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
  useMediaQuery,
  LinearProgress,
  Chip,
  Button,
} from "@mui/material";
import {
  AssignmentOutlined,
  CheckCircleOutlined,
  HourglassEmptyOutlined,
  PriorityHighOutlined,
  PlayArrowOutlined,
  TimerOutlined,
} from "@mui/icons-material";
import Header from "components/Header";
import { useNavigate } from "react-router-dom";

const statusColor = (s) => {
  switch (s) {
    case "Completed": return "success";
    case "In Progress": return "warning";
    case "Review": return "info";
    case "Paused": return "default";
    default: return "primary";
  }
};

const priorityColor = (p) =>
  p === "High" ? "#f44336" : p === "Medium" ? "#ff9800" : "#4caf50";

const formatTime = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
};

// Live timer for active task
const LiveTimer = ({ activeTask }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!activeTask) return;
    const base = activeTask.totalTime || 0;
    const resumedAt = activeTask.lastResumedAt
      ? new Date(activeTask.lastResumedAt).getTime()
      : Date.now();

    const tick = () => {
      const extra = Math.floor((Date.now() - resumedAt) / 1000);
      setElapsed(base + extra);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [activeTask]);

  if (!activeTask) return null;

  return (
    <Typography
      variant="h3"
      fontWeight="bold"
      sx={{ color: "#4caf50", fontFamily: "monospace" }}
    >
      {formatTime(elapsed)}
    </Typography>
  );
};

const EmployeeDashboard = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:1000px)");
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const employee = JSON.parse(localStorage.getItem("employee") || "{}");

  const fetchStats = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/employee/dashboard/stats"), {
        headers: { Authorization: `Bearer ${localStorage.getItem("employeeToken")}` },
      });
      const data = await res.json();
      setStats(data || {});
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchStats();
    // Poll every 10s — picks up new task assignments quickly
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  if (!stats) {
    return <Box m="2rem">Loading...</Box>;
  }
  const recentTasks = Array.isArray(stats.recentTasks) ? stats.recentTasks : [];

  const kpiCards = [
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      icon: <AssignmentOutlined sx={{ fontSize: "2rem" }} />,
    },
    {
      label: "Completed",
      value: stats.completedTasks,
      icon: <CheckCircleOutlined sx={{ fontSize: "2rem", color: "#4caf50" }} />,
    },
    {
      label: "In Progress",
      value: stats.inProgressTasks,
      icon: <HourglassEmptyOutlined sx={{ fontSize: "2rem", color: "#ff9800" }} />,
    },
    {
      label: "High Priority",
      value: stats.highPriorityTasks,
      icon: <PriorityHighOutlined sx={{ fontSize: "2rem", color: "#f44336" }} />,
    },
  ];

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title={`WELCOME, ${employee?.name?.toUpperCase() || "EMPLOYEE"}`}
        subtitle="Here's an overview of your tasks and performance."
      />

      {/* ACTIVE TASK BANNER */}
      {stats.activeTask && (
        <Card
          sx={{
            backgroundColor: "#1b5e20",
            borderRadius: "1rem",
            mb: "1.5rem",
            border: "1px solid #4caf50",
            cursor: "pointer",
          }}
          onClick={() => navigate("/employee/tasks")}
        >
          <CardContent sx={{ py: "1rem !important" }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="1rem">
              <Box display="flex" alignItems="center" gap="1rem">
                <Box
                  width="12px"
                  height="12px"
                  borderRadius="50%"
                  backgroundColor="#4caf50"
                  sx={{ animation: "pulse 1.5s infinite" }}
                />
                <Box>
                  <Typography fontWeight="bold" color="white">
                    Active: {stats.activeTask.title}
                  </Typography>
                  <Typography variant="caption" color="rgba(255,255,255,0.7)">
                    Timer is running — click to manage
                  </Typography>
                </Box>
              </Box>
              <LiveTimer activeTask={stats.activeTask} />
            </Box>
          </CardContent>
        </Card>
      )}

      {/* NEW TASK ALERT */}
      {stats.assignedTasks > 0 && (
        <Card
          sx={{
            backgroundColor: theme.palette.primary.light,
            borderRadius: "1rem",
            mb: "1.5rem",
            cursor: "pointer",
          }}
          onClick={() => navigate("/employee/tasks")}
        >
          <CardContent sx={{ py: "1rem !important", display: "flex", alignItems: "center", gap: "1rem" }}>
            <PlayArrowOutlined sx={{ color: theme.palette.secondary[300] }} />
            <Box flex={1}>
              <Typography fontWeight="bold">
                {stats.assignedTasks} task{stats.assignedTasks > 1 ? "s" : ""} waiting to be started
              </Typography>
              <Typography variant="caption" color={theme.palette.secondary[300]}>
                Click to view and start your tasks
              </Typography>
            </Box>
            <Button variant="outlined" size="small">View Tasks</Button>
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
        {kpiCards.map((card) => (
          <Card key={card.label} sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography color={theme.palette.secondary[300]}>{card.label}</Typography>
                {card.icon}
              </Box>
              <Typography variant="h2" fontWeight="bold" mt="1rem">{card.value}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* EFFICIENCY + RECENT TASKS */}
      <Box
        mt="2rem"
        display="grid"
        gridTemplateColumns={isNonMobile ? "1fr 2fr" : "1fr"}
        gap="2rem"
      >
        {/* EFFICIENCY */}
        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "1rem" }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">My Efficiency</Typography>
            <Typography variant="h2" mb="1rem">{stats.efficiency}%</Typography>
            <LinearProgress variant="determinate" value={stats.efficiency} sx={{ height: 12, borderRadius: 5 }} />

            <Box mt="2rem" display="flex" flexDirection="column" gap="0.7rem">
              {[
                { label: "Assigned", value: stats.assignedTasks },
                { label: "In Progress", value: stats.inProgressTasks },
                { label: "Paused", value: stats.pausedTasks },
                { label: "In Review", value: stats.reviewTasks },
                { label: "Completed", value: stats.completedTasks },
              ].map((item) => (
                <Box key={item.label} display="flex" justifyContent="space-between">
                  <Typography color={theme.palette.secondary[300]}>{item.label}</Typography>
                  <Typography fontWeight="bold">{item.value}</Typography>
                </Box>
              ))}
            </Box>

            {/* TOTAL TIME WORKED */}
            <Box mt="1.5rem" p="0.8rem" borderRadius="0.7rem" backgroundColor={theme.palette.primary.light}>
              <Box display="flex" alignItems="center" gap="0.5rem">
                <TimerOutlined sx={{ fontSize: "1.2rem" }} />
                <Typography variant="body2" fontWeight="bold">Total Time Worked</Typography>
              </Box>
              <Typography variant="h5" mt="0.3rem" fontFamily="monospace">
                {formatTime(stats.totalTimeWorked)}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* RECENT TASKS */}
        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "1rem" }}>
          <CardContent>
            <Typography variant="h4" fontWeight="bold" mb="1.5rem">Recent Tasks</Typography>

            {recentTasks.length === 0 ? (
              <Typography color={theme.palette.secondary[300]}>No tasks assigned yet.</Typography>
            ) : (
              <Box display="flex" flexDirection="column" gap="1rem">
                {recentTasks.map((task) => (
                  <Box
                    key={task._id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    p="0.8rem 1rem"
                    borderRadius="0.7rem"
                    backgroundColor={theme.palette.primary.light}
                    sx={{ cursor: "pointer" }}
                    onClick={() => navigate("/employee/tasks")}
                  >
                    <Box>
                      <Typography fontWeight="bold">{task.title}</Typography>
                      <Box display="flex" alignItems="center" gap="0.5rem" mt="0.3rem">
                        <Box
                          px="0.6rem"
                          py="0.1rem"
                          borderRadius="20px"
                          fontSize="0.75rem"
                          color="white"
                          backgroundColor={priorityColor(task.priority)}
                        >
                          {task.priority}
                        </Box>
                        {task.dueDate && (
                          <Typography variant="caption" color={theme.palette.secondary[300]}>
                            Due: {task.dueDate}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                    <Box display="flex" flexDirection="column" alignItems="flex-end" gap="0.3rem">
                      <Chip label={task.status} color={statusColor(task.status)} size="small" />
                      {task.totalTime > 0 && (
                        <Typography variant="caption" fontFamily="monospace" color={theme.palette.secondary[300]}>
                          {formatTime(task.totalTime)}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>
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

export default EmployeeDashboard;
