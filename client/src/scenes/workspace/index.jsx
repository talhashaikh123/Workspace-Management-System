import React, { useEffect, useState, useCallback } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Button,
  useTheme,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Avatar,
  Alert,
  Snackbar,
  Tooltip,
  IconButton,
  Collapse,
} from "@mui/material";
import {
  CheckCircleOutlined,
  AddOutlined,
  ExpandLessOutlined,
  DeleteOutlineOutlined,
  FiberManualRecordOutlined,
  CalendarTodayOutlined,
  AssignmentIndOutlined,
} from "@mui/icons-material";
import Header from "components/Header";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────

const STATUSES = ["Assigned", "In Progress", "Paused", "Review", "Completed"];

const PRIORITY = {
  High:   "#ef4444",
  Medium: "#f59e0b",
  Low:    "#22c55e",
};

const COL = {
  Assigned:      { accent: "#6366f1", label: "ASSIGNED" },
  "In Progress": { accent: "#f59e0b", label: "IN PROGRESS" },
  Paused:        { accent: "#64748b", label: "PAUSED" },
  Review:        { accent: "#06b6d4", label: "REVIEW" },
  Completed:     { accent: "#22c55e", label: "COMPLETED" },
};

// ─── TASK CARD ────────────────────────────────────────────────────────────────

const TaskCard = ({ task, theme, onAssign, onDelete }) => {
  const accent = COL[task.status]?.accent || "#6366f1";
  const isDark = theme.palette.mode === "dark";
  const border = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
  const divider = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.alt,
        borderRadius: "10px",
        border: `1px solid ${border}`,
        borderLeft: `3px solid ${task.isRunning ? "#22c55e" : accent}`,
        boxShadow: task.isRunning
          ? "0 0 0 1px #22c55e25, 0 4px 14px rgba(34,197,94,0.10)"
          : "0 1px 6px rgba(0,0,0,0.07)",
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: task.isRunning
            ? "0 0 0 1px #22c55e35, 0 8px 22px rgba(34,197,94,0.15)"
            : "0 4px 16px rgba(0,0,0,0.12)",
        },
      }}
    >
      <Box p="12px 14px">
        {/* TITLE + LIVE */}
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap="8px" mb="7px">
          <Typography sx={{ fontWeight: 600, fontSize: "0.84rem", lineHeight: 1.4, flex: 1 }}>
            {task.title}
          </Typography>
          {task.isRunning && (
            <Box
              display="flex" alignItems="center" gap="3px"
              px="6px" py="2px" borderRadius="20px" flexShrink={0}
              sx={{ backgroundColor: "#22c55e18", border: "1px solid #22c55e35" }}
            >
              <FiberManualRecordOutlined sx={{ fontSize: "7px", color: "#22c55e", animation: "blink 1.4s infinite" }} />
              <Typography sx={{ fontSize: "0.58rem", color: "#22c55e", fontWeight: 700, letterSpacing: "0.4px" }}>
                LIVE
              </Typography>
            </Box>
          )}
        </Box>

        {/* DESCRIPTION */}
        {task.description && (
          <Typography
            sx={{
              fontSize: "0.75rem",
              color: theme.palette.secondary[300],
              lineHeight: 1.5,
              mb: "9px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {task.description}
          </Typography>
        )}

        {/* PRIORITY + DUE DATE */}
        <Box display="flex" alignItems="center" gap="6px" flexWrap="wrap" mb="10px">
          <Box
            px="7px" py="2px" borderRadius="5px"
            sx={{ backgroundColor: PRIORITY[task.priority] || PRIORITY.Medium }}
          >
            <Typography sx={{ fontSize: "0.58rem", color: "#fff", fontWeight: 700, letterSpacing: "0.5px" }}>
              {task.priority?.toUpperCase()}
            </Typography>
          </Box>
          {task.dueDate && (
            <Box display="flex" alignItems="center" gap="3px">
              <CalendarTodayOutlined sx={{ fontSize: "0.65rem", color: theme.palette.secondary[300] }} />
              <Typography sx={{ fontSize: "0.68rem", color: theme.palette.secondary[300] }}>
                {task.dueDate}
              </Typography>
            </Box>
          )}
        </Box>

        {/* FOOTER — assignee + actions */}
        <Box
          display="flex" alignItems="center" justifyContent="space-between"
          pt="9px" sx={{ borderTop: `1px solid ${divider}` }}
        >
          {task.assignedToEmployee ? (
            <Box display="flex" alignItems="center" gap="5px">
              <Avatar sx={{ width: 20, height: 20, fontSize: "0.6rem", fontWeight: 700, backgroundColor: "#6366f1" }}>
                {task.assignedToEmployee?.name?.charAt(0)}
              </Avatar>
              <Typography sx={{ fontSize: "0.7rem", color: theme.palette.secondary[200] }}>
                {task.assignedToEmployee?.name}
              </Typography>
              <CheckCircleOutlined sx={{ fontSize: "0.75rem", color: "#22c55e" }} />
            </Box>
          ) : (
            <Typography sx={{ fontSize: "0.68rem", color: "#f59e0b" }}>⚠ Unassigned</Typography>
          )}

          <Box display="flex" gap="3px">
            <Tooltip title={task.assignedToEmployee ? "Reassign" : "Assign Employee"}>
              <IconButton
                size="small"
                onClick={() => onAssign(task)}
                sx={{
                  width: 24, height: 24,
                  backgroundColor: isDark ? "rgba(99,102,241,0.14)" : "rgba(99,102,241,0.08)",
                  color: "#6366f1",
                  "&:hover": { backgroundColor: "rgba(99,102,241,0.24)" },
                }}
              >
                <AssignmentIndOutlined sx={{ fontSize: "0.78rem" }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={() => onDelete(task._id)}
                sx={{
                  width: 24, height: 24,
                  backgroundColor: isDark ? "rgba(239,68,68,0.10)" : "rgba(239,68,68,0.06)",
                  color: "#ef4444",
                  "&:hover": { backgroundColor: "rgba(239,68,68,0.20)" },
                }}
              >
                <DeleteOutlineOutlined sx={{ fontSize: "0.78rem" }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

// ─── EMPTY COLUMN ─────────────────────────────────────────────────────────────

const EmptyCol = ({ accent, theme }) => (
  <Box
    display="flex" flexDirection="column" alignItems="center" justifyContent="center"
    py="30px" borderRadius="8px"
    sx={{ border: `1.5px dashed ${theme.palette.mode === "dark" ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)"}` }}
  >
    <Typography sx={{ fontSize: "1.4rem", mb: "5px", opacity: 0.35 }}>📋</Typography>
    <Typography sx={{ fontSize: "0.7rem", color: theme.palette.secondary[300] }}>Empty</Typography>
  </Box>
);

// ─── MAIN ─────────────────────────────────────────────────────────────────────

const Workspace = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [assignedToEmployee, setAssignedToEmployee] = useState("");
  const [formOpen, setFormOpen] = useState(true);

  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [assignTaskId, setAssignTaskId] = useState(null);
  const [assignTaskTitle, setAssignTaskTitle] = useState("");
  const [assignEmployeeId, setAssignEmployeeId] = useState("");

  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const token = localStorage.getItem("token");

  const showSnack = (msg, sev = "success") => setSnackbar({ open: true, message: msg, severity: sev });

  const fetchTasks = useCallback(async () => {
    try {
      const r = await fetch(apiUrl("/task/all"), { headers: { Authorization: `Bearer ${token}` } });
      const d = await r.json();
      setTasks(Array.isArray(d) ? d : []);
    } catch (e) { console.error(e); setTasks([]); }
  }, [token]);

  const fetchEmployees = useCallback(async () => {
    try {
      const r = await fetch(apiUrl("/task/employees"), { headers: { Authorization: `Bearer ${token}` } });
      const d = await r.json();
      setEmployees(Array.isArray(d) ? d : []);
    } catch (e) { console.error(e); setEmployees([]); }
  }, [token]);

  useEffect(() => {
    fetchTasks(); fetchEmployees();
    const t = setInterval(fetchTasks, 15000);
    return () => clearInterval(t);
  }, [fetchTasks, fetchEmployees]);

  const handleCreate = async () => {
    if (!title.trim()) { showSnack("Title is required.", "error"); return; }
    if (!assignedToEmployee) { showSnack("Select an employee.", "warning"); return; }
    try {
      const r = await fetch(apiUrl("/task/create"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title, description, priority, dueDate }),
      });
      const task = await r.json();
      await fetch(apiUrl(`/task/${task._id}/assign-employee`), {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ employeeId: assignedToEmployee }),
      });
      showSnack(`Assigned to ${safeEmployees.find(e => e._id === assignedToEmployee)?.name || "employee"}.`);
      fetchTasks();
      setTitle(""); setDescription(""); setPriority("Medium"); setDueDate(""); setAssignedToEmployee("");
    } catch (e) { console.error(e); showSnack("Failed.", "error"); }
  };

  const handleReassign = async () => {
    if (!assignEmployeeId) return;
    try {
      const r = await fetch(apiUrl(`/task/${assignTaskId}/assign-employee`), {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ employeeId: assignEmployeeId }),
      });
      if (!r.ok) { const e = await r.json(); showSnack(e.message || "Failed.", "error"); return; }
      showSnack(`"${assignTaskTitle}" reassigned.`);
      setAssignDialogOpen(false); setAssignEmployeeId(""); fetchTasks();
    } catch (e) { console.error(e); }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(apiUrl(`/task/${id}`), { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      fetchTasks();
    } catch (e) { console.error(e); }
  };

  const openAssign = (task) => {
    setAssignTaskId(task._id); setAssignTaskTitle(task.title);
    setAssignEmployeeId(task.assignedToEmployee?._id || ""); setAssignDialogOpen(true);
  };

  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const safeEmployees = Array.isArray(employees) ? employees : [];
  const columns = STATUSES.map(s => ({ status: s, tasks: safeTasks.filter(t => t.status === s) }));
  const runningCount = safeTasks.filter(t => t.isRunning).length;

  // scrollbar style reused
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
      <Box
        px="2rem" pt="1.5rem" pb="1rem"
        display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="12px"
      >
        <Header title="WORKSPACE" subtitle="Create and assign tasks. Track live progress." />

        <Box display="flex" gap="8px" alignItems="center" flexWrap="wrap">
          {/* task count pill */}
          <Box
            px="12px" py="5px" borderRadius="20px"
            sx={{ backgroundColor: theme.palette.background.alt, border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}
          >
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 600 }}>{safeTasks.length} tasks</Typography>
          </Box>

          {/* running pill */}
          {runningCount > 0 && (
            <Box
              px="12px" py="5px" borderRadius="20px" display="flex" alignItems="center" gap="5px"
              sx={{ backgroundColor: "#22c55e15", border: "1px solid #22c55e35" }}
            >
              <FiberManualRecordOutlined sx={{ fontSize: "7px", color: "#22c55e", animation: "blink 1.4s infinite" }} />
              <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#22c55e" }}>
                {runningCount} live
              </Typography>
            </Box>
          )}

          {/* toggle form */}
          <Button
            size="small"
            variant={formOpen ? "contained" : "outlined"}
            startIcon={formOpen ? <ExpandLessOutlined /> : <AddOutlined />}
            onClick={() => setFormOpen(v => !v)}
            sx={{ borderRadius: "20px", textTransform: "none", fontSize: "0.78rem", px: "14px", py: "5px" }}
          >
            {formOpen ? "Hide form" : "New task"}
          </Button>
        </Box>
      </Box>

      {/* ── WARNING ── */}
      {safeEmployees.length === 0 && (
        <Box px="2rem" mb="12px">
          <Alert severity="warning" sx={{ borderRadius: "10px", fontSize: "0.8rem" }}>
            No approved employees. Approve employees before assigning tasks.
          </Alert>
        </Box>
      )}

      {/* ── CREATE FORM ── */}
      <Box px="2rem">
        <Collapse in={formOpen}>
          <Box
            mb="16px" p="18px 20px"
            sx={{
              backgroundColor: theme.palette.background.alt,
              borderRadius: "12px",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
              boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", mb: "14px", letterSpacing: "0.2px" }}>
              Create & Assign Task
            </Typography>

            {/* ROW 1 */}
            <Box display="grid" gridTemplateColumns="1fr 160px" gap="10px" mb="10px">
              <TextField
                label="Task title *" value={title} size="small" fullWidth
                onChange={e => setTitle(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleCreate()}
              />
              <TextField
                type="date" label="Due date" value={dueDate} size="small" fullWidth
                onChange={e => setDueDate(e.target.value)} InputLabelProps={{ shrink: true }}
              />
            </Box>

            {/* DESCRIPTION */}
            <TextField
              label="Description" value={description} size="small" fullWidth multiline rows={2}
              onChange={e => setDescription(e.target.value)} sx={{ mb: "10px" }}
            />

            {/* ROW 2 */}
            <Box display="grid" gridTemplateColumns="1fr 140px" gap="10px" mb="14px">
              <TextField
                select label="Assign to employee *" value={assignedToEmployee} size="small" fullWidth
                onChange={e => setAssignedToEmployee(e.target.value)}
                helperText={assignedToEmployee ? "✓ Will be notified instantly" : ""}
              >
                <MenuItem value="">— Select —</MenuItem>
                {safeEmployees.map(emp => (
                  <MenuItem key={emp._id} value={emp._id}>
                    <Box display="flex" alignItems="center" gap="8px">
                      <Avatar sx={{ width: 18, height: 18, fontSize: "0.55rem", backgroundColor: "#6366f1" }}>
                        {emp.name?.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontSize: "0.8rem", fontWeight: 500 }}>{emp.name}</Typography>
                        {emp.position && <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }}>{emp.position}</Typography>}
                      </Box>
                    </Box>
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select label="Priority" value={priority} size="small" fullWidth
                onChange={e => setPriority(e.target.value)}
              >
                {["Low", "Medium", "High"].map(p => (
                  <MenuItem key={p} value={p}>
                    <Box display="flex" alignItems="center" gap="7px">
                      <Box width="7px" height="7px" borderRadius="50%" sx={{ backgroundColor: PRIORITY[p] }} />
                      {p}
                    </Box>
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            <Box display="flex" justifyContent="flex-end">
              <Button
                variant="contained" onClick={handleCreate} disabled={safeEmployees.length === 0}
                startIcon={<AddOutlined />}
                sx={{ borderRadius: "8px", textTransform: "none", fontWeight: 600, px: "18px", py: "7px", fontSize: "0.82rem" }}
              >
                Create & Assign
              </Button>
            </Box>
          </Box>
        </Collapse>
      </Box>

      {/* ── KANBAN BOARD ── */}
      <Box
        px="2rem" pb="2rem"
        sx={{
          overflowX: "auto",
          ...thinScroll,
        }}
      >
        <Box
          display="flex"
          gap="12px"
          sx={{ minWidth: `${STATUSES.length * 200}px` }}
        >
          {columns.map(({ status, tasks: colTasks }) => {
            const { accent, label } = COL[status];
            return (
              <Box
                key={status}
                sx={{
                  flex: 1,
                  minWidth: "190px",
                  maxWidth: "320px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* COLUMN HEADER */}
                <Box
                  display="flex" justifyContent="space-between" alignItems="center"
                  px="12px" py="9px" mb="8px" borderRadius="8px"
                  sx={{
                    backgroundColor: theme.palette.background.alt,
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
                    borderTop: `2.5px solid ${accent}`,
                  }}
                >
                  <Box display="flex" alignItems="center" gap="7px">
                    <Box width="7px" height="7px" borderRadius="50%" sx={{ backgroundColor: accent }} />
                    <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.5px" }}>
                      {label}
                    </Typography>
                  </Box>
                  <Box
                    px="7px" py="1px" borderRadius="10px"
                    sx={{ backgroundColor: `${accent}20` }}
                  >
                    <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: accent }}>
                      {colTasks.length}
                    </Typography>
                  </Box>
                </Box>

                {/* CARDS */}
                <Box
                  display="flex" flexDirection="column" gap="8px"
                  sx={{
                    maxHeight: "calc(100vh - 340px)",
                    overflowY: "auto",
                    pr: "1px",
                    ...thinScroll,
                    "&::-webkit-scrollbar": { width: "3px" },
                  }}
                >
                  {colTasks.length === 0
                    ? <EmptyCol accent={accent} theme={theme} />
                    : colTasks.map(task => (
                        <TaskCard
                          key={task._id} task={task} theme={theme}
                          onAssign={openAssign}
                          onDelete={id => { setSelectedTaskId(id); setOpenDeleteDialog(true); }}
                        />
                      ))
                  }
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* ── DELETE DIALOG ── */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}
        PaperProps={{ sx: { borderRadius: "12px", minWidth: "340px" } }}>
        <DialogTitle sx={{ fontWeight: 700, fontSize: "1rem" }}>Delete Task</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontSize: "0.85rem" }}>
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: "20px", pb: "14px" }}>
          <Button onClick={() => setOpenDeleteDialog(false)} sx={{ textTransform: "none", borderRadius: "7px" }}>Cancel</Button>
          <Button color="error" variant="contained" sx={{ textTransform: "none", borderRadius: "7px" }}
            onClick={() => { handleDelete(selectedTaskId); setOpenDeleteDialog(false); }}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── ASSIGN DIALOG ── */}
      <Dialog open={assignDialogOpen} onClose={() => setAssignDialogOpen(false)} fullWidth maxWidth="xs"
        PaperProps={{ sx: { borderRadius: "12px" } }}>
        <DialogTitle sx={{ fontWeight: 700, fontSize: "1rem" }}>Assign Employee</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", mb: "14px" }}>
            Task: <strong>{assignTaskTitle}</strong>
          </Typography>
          <TextField select fullWidth label="Select employee" value={assignEmployeeId} size="small"
            onChange={e => setAssignEmployeeId(e.target.value)}>
            <MenuItem value="">— Select —</MenuItem>
            {safeEmployees.map(emp => (
              <MenuItem key={emp._id} value={emp._id}>
                <Box display="flex" alignItems="center" gap="8px">
                  <Avatar sx={{ width: 20, height: 20, fontSize: "0.6rem", backgroundColor: "#6366f1" }}>
                    {emp.name?.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 500 }}>{emp.name}</Typography>
                    {emp.position && <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }}>{emp.position}</Typography>}
                  </Box>
                </Box>
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ px: "20px", pb: "14px" }}>
          <Button onClick={() => setAssignDialogOpen(false)} sx={{ textTransform: "none", borderRadius: "7px" }}>Cancel</Button>
          <Button variant="contained" onClick={handleReassign} disabled={!assignEmployeeId}
            sx={{ textTransform: "none", borderRadius: "7px" }}>
            Assign & Notify
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── SNACKBAR ── */}
      <Snackbar open={snackbar.open} autoHideDuration={4000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar(s => ({ ...s, open: false }))}
          sx={{ borderRadius: "9px" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
      `}</style>
    </Box>
  );
};

export default Workspace;
