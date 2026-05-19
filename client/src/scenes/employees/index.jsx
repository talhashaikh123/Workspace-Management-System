import React, { useCallback, useEffect, useState } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Chip,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Alert,
} from "@mui/material";
import {
  CheckCircleOutlined,
  CancelOutlined,
  HourglassEmptyOutlined,
  PeopleOutlined,
  SyncOutlined,
} from "@mui/icons-material";
import Header from "components/Header";

const statusColor = (status) => {
  switch (status) {
    case "Approved": return "success";
    case "Rejected": return "error";
    default: return "warning";
  }
};

const Employees = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [tab, setTab] = useState(0);
  const [employees, setEmployees] = useState([]);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [syncMsg, setSyncMsg] = useState("");

  const token = localStorage.getItem("token");

  const fetchEmployees = useCallback(async () => {
    try {
      const endpoint =
        tab === 0
          ? apiUrl("/employee/approval/pending")
          : tab === 1
          ? apiUrl("/employee/approval/approved")
          : apiUrl("/employee/approval/all");

      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setEmployees([]);
    }
  }, [tab, token]);

  const handleApprove = async (id) => {
    try {
      await fetch(apiUrl(`/employee/approval/${id}/approve`), {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const openRejectDialog = (id) => {
    setSelectedId(id);
    setRejectReason("");
    setRejectDialogOpen(true);
  };

  const handleReject = async () => {
    try {
      await fetch(apiUrl(`/employee/approval/${selectedId}/reject`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reason: rejectReason }),
      });
      setRejectDialogOpen(false);
      fetchEmployees();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSyncTeam = async () => {
    try {
      const res = await fetch(apiUrl("/employee/approval/sync-team"), {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSyncMsg(data?.message || "Team sync completed.");
      setTimeout(() => setSyncMsg(""), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="EMPLOYEE MANAGEMENT"
        subtitle="Review registrations, approve employees, and manage the workforce."
      />

      {/* SYNC ALERT */}
      {syncMsg && (
        <Alert severity="success" sx={{ mb: "1rem" }}>{syncMsg}</Alert>
      )}

      {/* TABS + SYNC BUTTON */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb="0.5rem">
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}
        >
          <Tab label="Pending Requests" icon={<HourglassEmptyOutlined />} iconPosition="start" />
          <Tab label="Approved" icon={<CheckCircleOutlined />} iconPosition="start" />
          <Tab label="All Employees" icon={<PeopleOutlined />} iconPosition="start" />
        </Tabs>

        <Button
          variant="outlined"
          size="small"
          startIcon={<SyncOutlined />}
          onClick={handleSyncTeam}
          sx={{ ml: "1rem", whiteSpace: "nowrap" }}
        >
          Sync to Team
        </Button>
      </Box>

      {(employees?.length || 0) === 0 ? (
        <Card sx={{ mt: "2rem", backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "2rem", textAlign: "center" }}>
          <Typography color={theme.palette.secondary[300]}>
            {tab === 0 ? "No pending requests." : tab === 1 ? "No approved employees yet." : "No employees found."}
          </Typography>
        </Card>
      ) : (
        <Box
          mt="2rem"
          display="grid"
          gridTemplateColumns="repeat(3, minmax(0, 1fr))"
          gap="1.5rem"
          sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 3" } }}
        >
          {(employees || []).map((emp) => (
            <Card
              key={emp._id}
              sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem" }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" gap="1rem" mb="1rem">
                  <Avatar sx={{ width: 52, height: 52, fontSize: "1.4rem", backgroundColor: theme.palette.secondary[300], color: theme.palette.primary[600] }}>
                    {emp.name?.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" fontWeight="bold">{emp.name}</Typography>
                    <Typography variant="caption" color={theme.palette.secondary[300]}>{emp.email}</Typography>
                  </Box>
                </Box>

                <Box display="flex" flexDirection="column" gap="0.4rem" mb="1rem">
                  {emp.department && (
                    <Typography variant="body2">
                      <strong>Department:</strong> {emp.department}
                    </Typography>
                  )}
                  {emp.position && (
                    <Typography variant="body2">
                      <strong>Position:</strong> {emp.position}
                    </Typography>
                  )}
                  {emp.phone && (
                    <Typography variant="body2">
                      <strong>Phone:</strong> {emp.phone}
                    </Typography>
                  )}
                  <Typography variant="body2">
                    <strong>Joined:</strong>{" "}
                    {emp.joinDate || new Date(emp.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Chip
                    label={emp.approvalStatus}
                    color={statusColor(emp.approvalStatus)}
                    size="small"
                  />

                  {emp.approvalStatus === "Pending" && (
                    <Box display="flex" gap="0.5rem">
                      <Button
                        size="small"
                        variant="contained"
                        color="success"
                        startIcon={<CheckCircleOutlined />}
                        onClick={() => handleApprove(emp._id)}
                      >
                        Approve
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="error"
                        startIcon={<CancelOutlined />}
                        onClick={() => openRejectDialog(emp._id)}
                      >
                        Reject
                      </Button>
                    </Box>
                  )}
                </Box>

                {emp.approvalStatus === "Rejected" && emp.rejectionReason && (
                  <Typography variant="caption" color="error" mt="0.5rem" display="block">
                    Reason: {emp.rejectionReason}
                  </Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* REJECT DIALOG */}
      <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)}>
        <DialogTitle>Reject Employee</DialogTitle>
        <DialogContent>
          <DialogContentText mb="1rem">
            Optionally provide a reason for rejection.
          </DialogContentText>
          <TextField
            fullWidth
            label="Reason (optional)"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleReject}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Employees;
