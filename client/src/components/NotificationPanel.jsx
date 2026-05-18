import React, { useEffect, useState, useCallback } from "react";
import { apiUrl } from "utils/api";
import {
  Box,
  Badge,
  IconButton,
  Popover,
  Typography,
  List,
  ListItem,
  ListItemText,
  Button,
  Divider,
  useTheme,
} from "@mui/material";
import { NotificationsOutlined } from "@mui/icons-material";

const typeIcon = (type) => {
  switch (type) {
    case "employee_registered": return "👤";
    case "employee_approved": return "✅";
    case "employee_rejected": return "❌";
    case "task_assigned": return "📋";
    case "task_started": return "▶️";
    case "task_completed": return "🏁";
    case "task_review": return "🔍";
    default: return "🔔";
  }
};

const NotificationPanel = ({ isEmployee = false }) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const tokenKey = isEmployee ? "employeeToken" : "token";
  const baseUrl = isEmployee
    ? apiUrl("/notifications/employee")
    : apiUrl("/notifications/admin");

  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await fetch(`${baseUrl}/unread-count`, {
        headers: { Authorization: `Bearer ${localStorage.getItem(tokenKey)}` },
      });
      const data = await res.json();
      setUnreadCount(data?.count || 0);
    } catch (error) {
      console.error(error);
      setUnreadCount(0);
    }
  }, [baseUrl, tokenKey]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(baseUrl, {
        headers: { Authorization: `Bearer ${localStorage.getItem(tokenKey)}` },
      });
      const data = await res.json();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setNotifications([]);
    }
  };

  const markAllRead = async () => {
    try {
      await fetch(`${baseUrl}/read`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem(tokenKey)}` },
      });
      setUnreadCount(0);
      setNotifications((prev) =>
        (Array.isArray(prev) ? prev : []).map((n) => ({ ...n, isRead: true }))
      );
    } catch (error) {
      console.error(error);
    }
  };

  // Poll every 15 seconds
  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 15000);
    return () => clearInterval(interval);
  }, [fetchUnreadCount]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
    fetchNotifications();
    markAllRead();
  };

  const handleClose = () => setAnchorEl(null);

  const open = Boolean(anchorEl);

  return (
    <>
      <IconButton onClick={handleOpen}>
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsOutlined />
        </Badge>
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            width: 360,
            maxHeight: 480,
            backgroundColor: theme.palette.background.alt,
            borderRadius: "1rem",
            overflow: "hidden",
          },
        }}
      >
        {/* HEADER */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          p="1rem 1.5rem"
          borderBottom={`1px solid ${theme.palette.divider}`}
        >
          <Typography variant="h5" fontWeight="bold">
            Notifications
          </Typography>
          {(notifications?.length || 0) > 0 && (
            <Button size="small" onClick={markAllRead}>
              Mark all read
            </Button>
          )}
        </Box>

        {/* LIST */}
        <Box sx={{ overflowY: "auto", maxHeight: 380 }}>
          {(notifications?.length || 0) === 0 ? (
            <Box p="2rem" textAlign="center">
              <Typography color={theme.palette.secondary[300]}>
                No notifications yet.
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              {(notifications || []).map((n, i) => (
                <React.Fragment key={n._id}>
                  <ListItem
                    alignItems="flex-start"
                    sx={{
                      backgroundColor: n.isRead
                        ? "transparent"
                        : theme.palette.primary.light,
                      px: "1.5rem",
                      py: "0.8rem",
                    }}
                  >
                    <Box mr="0.8rem" mt="0.2rem" fontSize="1.2rem">
                      {typeIcon(n.type)}
                    </Box>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight={n.isRead ? "normal" : "bold"}>
                          {n.message}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" color={theme.palette.secondary[300]}>
                          {new Date(n.createdAt).toLocaleString()}
                        </Typography>
                      }
                    />
                  </ListItem>
                  {i < (notifications?.length || 0) - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          )}
        </Box>
      </Popover>
    </>
  );
};

export default NotificationPanel;
