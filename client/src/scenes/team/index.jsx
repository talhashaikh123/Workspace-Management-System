import React, { useCallback, useEffect, useState } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  MenuItem,
  Avatar,
  useTheme,
  useMediaQuery,
  Chip,
  Divider,
  Tabs,
  Tab,
} from "@mui/material";
import {
  VerifiedOutlined,
} from "@mui/icons-material";
import Header from "components/Header";

const roleColor = (role) => {
  switch (role) {
    case "Owner": return "#9c27b0";
    case "Admin": return "#f44336";
    case "Manager": return "#ff9800";
    default: return "#1976d2";
  }
};

const Team = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [members, setMembers] = useState([]);
  const [tab, setTab] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");

  const token = localStorage.getItem("token");

  const fetchMembers = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/team/all"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setMembers([]);
    }
  }, [token]);

  const handleCreateMember = async () => {
    if (!name || !email) return;
    try {
      await fetch(apiUrl("/team/create"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email, role }),
      });
      fetchMembers();
      setName(""); setEmail(""); setRole("Member");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteMember = async (id) => {
    try {
      await fetch(apiUrl(`/team/${id}`), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMembers();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  // Split: employee-linked vs manually added
  const safeMembers = Array.isArray(members) ? members : [];
  const employeeMembers = safeMembers.filter((m) => m.employeeRef);
  const manualMembers = safeMembers.filter((m) => !m.employeeRef);
  const displayMembers = tab === 0 ? safeMembers : tab === 1 ? employeeMembers : manualMembers;

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="TEAMS"
        subtitle="All approved employees and manually added members."
      />

      {/* ADD MANUAL MEMBER */}
      <Card
        sx={{
          backgroundColor: theme.palette.background.alt,
          borderRadius: "1rem",
          p: "1.5rem",
          mb: "2rem",
        }}
      >
        <Typography variant="h4" mb="1.5rem">
          Add Team Member Manually
        </Typography>

        <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap="1rem">
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
          />
          <TextField
            select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            fullWidth
          >
            <MenuItem value="Owner">Owner</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Manager">Manager</MenuItem>
            <MenuItem value="Member">Member</MenuItem>
          </TextField>
        </Box>

        <Button variant="contained" sx={{ mt: "1.5rem" }} onClick={handleCreateMember}>
          Add Member
        </Button>
      </Card>

      {/* TABS */}
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{ mb: "1.5rem", borderBottom: `1px solid ${theme.palette.divider}` }}
      >
        <Tab label={`All Members (${safeMembers.length})`} />
        <Tab
          label={
            <Box display="flex" alignItems="center" gap="0.5rem">
              <VerifiedOutlined sx={{ fontSize: "1rem", color: "#4caf50" }} />
              Approved Employees ({employeeMembers.length})
            </Box>
          }
        />
        <Tab label={`Manual Members (${manualMembers.length})`} />
      </Tabs>

      {/* MEMBER CARDS */}
      {(displayMembers?.length || 0) === 0 ? (
        <Card sx={{ backgroundColor: theme.palette.background.alt, borderRadius: "1rem", p: "2rem", textAlign: "center" }}>
          <Typography color={theme.palette.secondary[300]}>
            {tab === 1
              ? "No approved employees yet. Approve employees from the Employees page."
              : "No members found."}
          </Typography>
        </Card>
      ) : (
        <Box
          display="grid"
          gridTemplateColumns="repeat(4, minmax(0, 1fr))"
          rowGap="20px"
          columnGap="1.33%"
          sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" } }}
        >
          {(displayMembers || []).map((member) => (
            <Card
              key={member._id}
              sx={{
                backgroundColor: theme.palette.background.alt,
                borderRadius: "1rem",
                p: "1rem",
                border: member.employeeRef
                  ? `1px solid ${theme.palette.secondary[300]}30`
                  : "1px solid transparent",
              }}
            >
              <CardContent>
                {/* EMPLOYEE BADGE */}
                {member.employeeRef && (
                  <Box display="flex" justifyContent="flex-end" mb="0.5rem">
                    <Chip
                      icon={<VerifiedOutlined sx={{ fontSize: "0.9rem" }} />}
                      label="Employee"
                      size="small"
                      sx={{ backgroundColor: "#1b5e2040", color: "#4caf50", fontSize: "0.7rem" }}
                    />
                  </Box>
                )}

                <Box display="flex" justifyContent="center" mb="1rem">
                  <Avatar
                    sx={{
                      width: 70,
                      height: 70,
                      fontSize: "2rem",
                      backgroundColor: member.employeeRef
                        ? theme.palette.secondary[300]
                        : theme.palette.primary[400],
                      color: theme.palette.primary[600],
                    }}
                  >
                    {member.name?.[0]}
                  </Avatar>
                </Box>

                <Typography variant="h5" fontWeight="bold" textAlign="center">
                  {member.name}
                </Typography>

                <Typography
                  textAlign="center"
                  sx={{ mt: "0.3rem" }}
                  color={theme.palette.secondary[300]}
                  variant="body2"
                >
                  {member.email}
                </Typography>

                {/* ROLE BADGE */}
                <Box display="flex" justifyContent="center" mt="0.8rem">
                  <Box
                    px="0.8rem"
                    py="0.2rem"
                    borderRadius="20px"
                    fontSize="0.75rem"
                    color="white"
                    backgroundColor={roleColor(member.role)}
                  >
                    {member.role}
                  </Box>
                </Box>

                {/* EMPLOYEE DETAILS */}
                {member.employeeRef && (
                  <>
                    <Divider sx={{ my: "0.8rem" }} />
                    <Box display="flex" flexDirection="column" gap="0.3rem">
                      {member.employeeRef.position && (
                        <Typography variant="caption" color={theme.palette.secondary[300]} textAlign="center">
                          {member.employeeRef.position}
                        </Typography>
                      )}
                      {member.employeeRef.department && (
                        <Typography variant="caption" color={theme.palette.secondary[300]} textAlign="center">
                          {member.employeeRef.department}
                        </Typography>
                      )}
                    </Box>
                  </>
                )}

                <Box mt="1.5rem" display="flex" justifyContent="center">
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDeleteMember(member._id)}
                  >
                    Remove
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Team;
