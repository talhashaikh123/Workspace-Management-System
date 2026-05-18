import React, { useEffect, useState, useCallback } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Typography,
  Button,
  useTheme,
  LinearProgress,
  Tooltip,
} from "@mui/material";
import {
  PlayArrowOutlined,
  PauseOutlined,
  ReplayOutlined,
  CheckCircleOutlined,
  RateReviewOutlined,
  FiberManualRecordOutlined,
  CalendarTodayOutlined,
  TimerOutlined,
  AssignmentOutlined,
} from "@mui/icons-material";
import Header from "components/Header";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────

const STATUSES = ["Assigned", "In Progress", "Paused", "Review", "Completed"];

const PRIORITY = {
  High:   { bg: "#ef4444", label: "HIGH" },
  Medium: { bg: "#f59e0b", label: "MEDIUM" },
  Low:    { bg: "#22c55e", label: "LOW" },
};

const COL = {
  Assigned:      { accent: "#6366f1", icon: "📋", label: "ASSIGNED" },
  "In Progress": { accent: "#f59e0b", icon: "⚡", label: "IN PROGRESS" },
  Paused:        { accent: "#64748b", icon: "⏸", label: "PAUSED" },
  Review:        { accent: "#06b6d4", icon: "🔍", label: "REVIEW" },
  Completed:     { accent: "#22c55e", icon: "✅", label: "COMPLETED" },
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const fmt = (s) => {
  if (!s) return "0s";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  if (h > 0) return `${h}h ${m}m ${sec}s`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
};

const live = (task) => {
  if (!task) return 0;
  if (!task.isRunning || !task.lastResumedAt) return task.totalTime || 0;
  return (task.totalTime || 0) + Math.floor((Date.now() - new Date(task.lastResumedAt).getTime()) / 1000);
};

// ─── TIMER ────────────────────────────────────────────────────────────────────

const Timer = ({ task, large = false }) => {
  const [elapsed, setElapsed] = useState(live(task));
  useEffect(() => {
    setElapsed(live(task));
    if (!task.isRunning) return;
    const id = setInterval(() => setElapsed(live(task)), 1000);
    return () => clearInterval(id);
  }, [task.isRunning, task.lastResumedAt, task.totalTime]);

  return (
    <Box display="flex" alignItems="center" gap="4px">
      <TimerOutlined sx={{ fontSize: large ? "1rem" : "0.72rem", color: task.isRunning ? "#22c55e" : "inherit", opacity: 0.7 }} />
      <Typography sx={{
        fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.4px",
        fontSize: large ? "1.05rem" : "0.76rem",
        color: task.isRunning ? "#22c55e" : "inherit",
      }}>
        {fmt(elapsed)}
      </Typography>
    </Box>
  );
};

// ─── TASK CARD ────────────────────────────────────────────────────────────────

const TaskCard = ({ task, status, onAction, loading, theme }) => {
  const isDark = theme.palette.mode === "dark";
  const col = COL[status];
  const pri = PRIORITY[task.priority] || PRIORITY.Medium;
  const divider = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  const btns = [];

  if (status === "Assigned")
    btns.push(
      <Button key="start" size="small" variant="contained" color="success"
        startIcon={<PlayArrowOutlined />} disabled={loading}
        onClick={() => onAction(task._id, "start")}
        sx={{ borderRadius: "6px", textTransform: "none", fontSize: "0.72rem", fontWeight: 600, py: "3px", px: "10px" }}>
        Start
      </Button>
    );

  if (task.isRunning)
    btns.push(
      <Button key="pause" size="small" variant="contained" color="warning"
        startIcon={<PauseOutlined />} disabled={loading}
        onClick={() => onAction(task._id, "pause")}
        sx={{ borderRadius: "6px", textTransform: "none", fontSize: "0.72rem", fontWeight: 600, py: "3px", px: "10px" }}>
        Pause
      </Button>
    );

  if (status === "Paused" && !task.isRunning)
    btns.push(
      <Button key="resume" size="small" variant="contained" color="info"
        startIcon={<ReplayOutlined />} disabled={loading}
        onClick={() => onAction(task._id, "resume")}
        sx={{ borderRadius: "6px", textTransform: "none", fontSize: "0.72rem", fontWeight: 600, py: "3px", px: "10px" }}>
        Resume
      </Button>
    );

  if (status === "In Progress" || status === "Paused")
    btns.push(
      <Tooltip key="review" title="Submit for review">
        <Button size="small" variant="outlined"
          startIcon={<RateReviewOutlined />} disabled={loading}
          onClick={() => onAction(task._id, "review")}
          sx={{ borderRadius: "6px", textTransform: "none", fontSize: "0.72rem", py: "3px", px: "10px" }}>
          Review
        </Button>
      </Tooltip>
    );

  if (status === "In Progress" || status === "Review")
    btns.push(
      <Button key="complete" size="small" variant="contained" color="success"
        startIcon={<CheckCircleOutlined />} disabled={loading}
        onClick={() => onAction(task._id, "complete")}
        sx={{ borderRadius: "6px", textTransform: "none", fontSize: "0.72rem", fontWeight: 600, py: "3px", px: "10px" }}>
        Complete
      </Button>
    );

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.alt,
        borderRadius: "10px",
        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
        borderLeft: `3px solid ${task.isRunning ? "#22c55e" : col.accent}`,
        boxShadow: task.isRunning
          ? "0 0 0 1px #22c55e22, 0 4px 14px rgba(34,197,94,0.10)"
          : "0 1px 6px rgba(0,0,0,0.07)",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: task.isRunning
            ? "0 0 0 1px #22c55e35, 0 8px 20px rgba(34,197,94,0.14)"
            : "0 4px 14px rgba(0,0,0,0.11)",
        },
      }}
    >
      <Box p="12px 14px">
        {/* TITLE + LIVE */}
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap="8px" mb="6px">
          <Typography sx={{ fontWeight: 600, fontSize: "0.84rem", lineHeight: 1.4, flex: 1 }}>
            {task.title}
          </Typography>
          {task.isRunning && (
            <Box display="flex" alignItems="center" gap="3px" px="6px" py="2px" borderRadius="20px" flexShrink={0}
              sx={{ backgroundColor: "#22c55e15", border: "1px solid #22c55e30" }}>
              <FiberManualRecordOutlined sx={{ fontSize: "7px", color: "#22c55e", animation: "blink 1.4s infinite" }} />
              <Typography sx={{ fontSize: "0.58rem", color: "#22c55e", fontWeight: 700, letterSpacing: "0.4px" }}>LIVE</Typography>
            </Box>
          )}
        </Box>

        {/* DESCRIPTION */}
        {task.description && (
          <Typography sx={{
            fontSize: "0.74rem", color: theme.palette.secondary[300], lineHeight: 1.5, mb: "9px",
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {task.description}
          </Typography>
        )}

        {/* PRIORITY + DUE */}
        <Box display="flex" alignItems="center" gap="6px" flexWrap="wrap" mb="9px">
          <Box px="7px" py="2px" borderRadius="5px" sx={{ backgroundColor: pri.bg }}>
            <Typography sx={{ fontSize: "0.58rem", color: "#fff", fontWeight: 700, letterSpacing: "0.5px" }}>
              {pri.label}
            </Typography>
          </Box>
          {task.dueDate && (
            <Box display="flex" alignItems="center" gap="3px">
              <CalendarTodayOutlined sx={{ fontSize: "0.65rem", color: theme.palette.secondary[300] }} />
              <Typography sx={{ fontSize: "0.68rem", color: theme.palette.secondary[300] }}>{task.dueDate}</Typography>
            </Box>
          )}
        </Box>

        {/* TIMER BOX */}
        <Box
          display="flex" alignItems="center" justifyContent="space-between"
          px="9px" py="6px" borderRadius="7px" mb="9px"
          sx={{
            backgroundColor: task.isRunning
              ? "#22c55e10"
              : isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
            border: task.isRunning ? "1px solid #22c55e28" : "1px solid transparent",
          }}
        >
          <Timer task={task} />
          {task.isRunning && (
            <LinearProgress sx={{
              width: "50px", height: "2px", borderRadius: "2px",
              backgroundColor: "#22c55e25",
              "& .MuiLinearProgress-bar": { backgroundColor: "#22c55e" },
            }} />
          )}
          {task.totalTime > 0 && !task.isRunning && (
            <Typography sx={{ fontSize: "0.65rem", color: theme.palette.secondary[300] }}>logged</Typography>
          )}
        </Box>

        {/* ACTIONS */}
        {btns.length > 0 && (
          <Box display="flex" gap="5px" flexWrap="wrap" pt="9px"
            sx={{ borderTop: `1px solid ${divider}` }}>
            {btns}
          </Box>
        )}

        {/* COMPLETED FOOTER */}
        {status === "Completed" && (
          <Box display="flex" alignItems="center" gap="5px" pt="9px"
            sx={{ borderTop: `1px solid ${divider}` }}>
            <CheckCircleOutlined sx={{ fontSize: "0.85rem", color: "#22c55e" }} />
            <Typography sx={{ fontSize: "0.72rem", color: "#22c55e", fontWeight: 600 }}>Completed</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

// ─── EMPTY COLUMN ─────────────────────────────────────────────────────────────

const EmptyCol = ({ theme }) => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center"
    py="28px" borderRadius="8px"
    sx={{ border: `1.5px dashed ${theme.palette.mode === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)"}` }}>
    <Typography sx={{ fontSize: "1.4rem", mb: "5px", opacity: 0.3 }}>📭</Typography>
    <Typography sx={{ fontSize: "0.68rem", color: theme.palette.secondary[300] }}>Empty</Typography>
  </Box>
);

// ─── MAIN ─────────────────────────────────────────────────────────────────────

const EmployeeTasks = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("employeeToken");

  const fetchTasks = useCallback(async () => {
    try {
      const r = await fetch(apiUrl("/employee/task/my-tasks"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const d = await r.json();
      setTasks(Array.isArray(d) ? d : []);
    } catch (e) { console.error(e); setTasks([]); }
  }, [token]);

  const callAction = async (id, action) => {
    setLoading(true);
    try {
      await fetch(apiUrl(`/employee/task/${id}/${action}`), {
        method: "PUT", headers: { Authorization: `Bearer ${token}` },
      });
      await fetchTasks();
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchTasks();
    const t = setInterval(fetchTasks, 10000);
    return () => clearInterval(t);
  }, [fetchTasks]);

  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const columns = STATUSES.map(s => ({ status: s, tasks: safeTasks.filter(t => t.status === s) }));
  const activeTask = safeTasks.find(t => t.isRunning);
  const total = safeTasks.length;
  const done = safeTasks.filter(t => t.status === "Completed").length;

  const thinScroll = {
    "&::-webkit-scrollbar": { width: "3px", height: "3px" },
    "&::-webkit-scrollbar-track": { background: "transparent" },
    "&::-webkit-scrollbar-thumb": {
      background: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
      borderRadius: "3px",
    },
    scrollbarWidth: "thin",
    scrollbarColor: isDark ? "rgba(255,255,255,0.15) transparent" : "rgba(0,0,0,0.15) transparent",
  };

  return (
    <Box m="0">
      {/* ── TOPBAR ── */}
      <Box px="2rem" pt="1.5rem" pb="1rem"
        display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="12px">
        <Header title="MY TASKS" subtitle="Start, pause, resume, and complete your assigned tasks." />

        <Box display="flex" gap="8px" alignItems="center" flexWrap="wrap">
          <Box px="12px" py="5px" borderRadius="20px"
            sx={{ backgroundColor: theme.palette.background.alt, border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 600 }}>
              <AssignmentOutlined sx={{ fontSize: "0.72rem", mr: "4px", verticalAlign: "middle" }} />
              {total} total
            </Typography>
          </Box>
          <Box px="12px" py="5px" borderRadius="20px"
            sx={{ backgroundColor: "#22c55e14", border: "1px solid #22c55e30" }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#22c55e" }}>
              ✓ {done} done
            </Typography>
          </Box>
          {activeTask && (
            <Box px="12px" py="5px" borderRadius="20px" display="flex" alignItems="center" gap="5px"
              sx={{ backgroundColor: "#22c55e14", border: "1px solid #22c55e30" }}>
              <FiberManualRecordOutlined sx={{ fontSize: "7px", color: "#22c55e", animation: "blink 1.4s infinite" }} />
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#22c55e" }}>Timer running</Typography>
            </Box>
          )}
        </Box>
      </Box>

      {/* ── ACTIVE TASK BANNER ── */}
      {activeTask && (
        <Box mx="2rem" mb="14px" px="18px" py="11px" borderRadius="10px"
          display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="10px"
          sx={{
            background: "linear-gradient(135deg, #14532d 0%, #166534 100%)",
            border: "1px solid #22c55e35",
            boxShadow: "0 4px 18px rgba(34,197,94,0.13)",
          }}>
          <Box display="flex" alignItems="center" gap="10px">
            <Box width="9px" height="9px" borderRadius="50%"
              sx={{ backgroundColor: "#22c55e", animation: "blink 1.4s infinite", flexShrink: 0 }} />
            <Box>
              <Typography sx={{ fontWeight: 700, color: "white", fontSize: "0.88rem" }}>
                {activeTask.title}
              </Typography>
              <Typography sx={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.6)" }}>
                Timer running · Pause to stop
              </Typography>
            </Box>
          </Box>
          <Timer task={activeTask} large />
        </Box>
      )}

      {/* ── EMPTY STATE ── */}
      {total === 0 && (
        <Box mx="2rem" mt="2rem" py="60px" borderRadius="14px"
          display="flex" flexDirection="column" alignItems="center" justifyContent="center"
          sx={{
            backgroundColor: theme.palette.background.alt,
            border: `1.5px dashed ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          }}>
          <Typography sx={{ fontSize: "2.8rem", mb: "12px" }}>📭</Typography>
          <Typography sx={{ fontWeight: 600, fontSize: "1rem", mb: "5px" }}>No tasks yet</Typography>
          <Typography sx={{ fontSize: "0.82rem", color: theme.palette.secondary[300] }}>
            Your admin will assign tasks to you soon.
          </Typography>
        </Box>
      )}

      {/* ── KANBAN BOARD ── */}
      {total > 0 && (
        <Box px="2rem" pb="2rem" sx={{ overflowX: "auto", ...thinScroll }}>
          <Box display="flex" gap="12px" sx={{ minWidth: `${STATUSES.length * 200}px` }}>
            {columns.map(({ status, tasks: colTasks }) => {
              const { accent, icon, label } = COL[status];
              return (
                <Box key={status} sx={{ flex: 1, minWidth: "190px", maxWidth: "320px", display: "flex", flexDirection: "column" }}>
                  {/* COLUMN HEADER */}
                  <Box display="flex" justifyContent="space-between" alignItems="center"
                    px="12px" py="9px" mb="8px" borderRadius="8px"
                    sx={{
                      backgroundColor: theme.palette.background.alt,
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
                      borderTop: `2.5px solid ${accent}`,
                    }}>
                    <Box display="flex" alignItems="center" gap="6px">
                      <Typography sx={{ fontSize: "0.85rem" }}>{icon}</Typography>
                      <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.5px" }}>
                        {label}
                      </Typography>
                    </Box>
                    <Box px="7px" py="1px" borderRadius="10px" sx={{ backgroundColor: `${accent}20` }}>
                      <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: accent }}>
                        {colTasks.length}
                      </Typography>
                    </Box>
                  </Box>

                  {/* CARDS */}
                  <Box display="flex" flexDirection="column" gap="8px"
                    sx={{
                      maxHeight: "calc(100vh - 320px)",
                      overflowY: "auto",
                      pr: "1px",
                      ...thinScroll,
                      "&::-webkit-scrollbar": { width: "3px" },
                    }}>
                    {colTasks.length === 0
                      ? <EmptyCol theme={theme} />
                      : colTasks.map(task => (
                          <TaskCard key={task._id} task={task} status={status}
                            onAction={callAction} loading={loading} theme={theme} />
                        ))
                    }
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
      `}</style>
    </Box>
  );
};

export default EmployeeTasks;
