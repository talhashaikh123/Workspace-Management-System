import React, { useEffect, useState } from "react";
import { apiUrl } from "utils/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
  useMediaQuery,
  Button,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";

import Header from "components/Header";

const Projects = () => {
  const theme = useTheme();

  const isNonMobile = useMediaQuery("(min-width:1000px)");

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [status, setStatus] = useState("Planning");

  const [deadline, setDeadline] = useState("");

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // FETCH PROJECTS
  const fetchProjects = async () => {
    try {
      const response = await fetch(apiUrl("/project/all"), {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setProjects([]);
    }
  };

  // CREATE PROJECT
  const handleCreateProject = async () => {
    try {
      const response = await fetch(apiUrl("/project/create"), {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: JSON.stringify({
          title,
          description,
          status,
          deadline,

          userName: JSON.parse(localStorage.getItem("user") || "{}")?.name,
        }),
      });

      await response.json();

      fetchProjects();

      setTitle("");
      setDescription("");
      setStatus("Planning");
      setDeadline("");
    } catch (error) {
      console.error(error);
    }
  };

  const handleMarkCompleted = async (id) => {
    try {
      await fetch(apiUrl(`/project/${id}`), {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: JSON.stringify({
          status: "Completed",
        }),
      });

      fetchProjects();
    } catch (error) {
      console.error(error);
    }
  };

  const openDeleteConfirmation = (id) => {
    setSelectedProjectId(id);

    setOpenDeleteDialog(true);
  };

  const handleDeleteProject = async (id) => {
    try {
      await fetch(apiUrl(`/project/${id}`), {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      fetchProjects();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="PROJECTS"
        subtitle="Manage workspace projects and team progress."
      />

      {/* CREATE PROJECT FORM */}
      <Card
        sx={{
          backgroundColor: theme.palette.background.alt,

          borderRadius: "1rem",

          p: "1.5rem",

          mb: "2rem",
        }}
      >
        <Typography variant="h4" mb="1.5rem">
          Create New Project
        </Typography>

        <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap="1rem">
          <TextField
            label="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            label="Deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            fullWidth
            InputLabelProps={{
              shrink: true,
            }}
          />

          <TextField
            label="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={4}
            sx={{
              gridColumn: "span 2",
            }}
          />

          <TextField
            select
            label="Project Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
          >
            <MenuItem value="Planning">Planning</MenuItem>

            <MenuItem value="In Progress">In Progress</MenuItem>

            <MenuItem value="Completed">Completed</MenuItem>
          </TextField>
        </Box>

        <Button
          variant="contained"
          sx={{
            mt: "1.5rem",
          }}
          onClick={handleCreateProject}
        >
          Create Project
        </Button>
      </Card>
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
      >
        <DialogTitle>Delete Project</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this project?
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>

          <Button
            color="error"
            onClick={() => {
              handleDeleteProject(selectedProjectId);

              setOpenDeleteDialog(false);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* PROJECT LIST */}
      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(4, minmax(0, 1fr))"
        justifyContent="space-between"
        rowGap="20px"
        columnGap="1.33%"
        sx={{
          "& > div": {
            gridColumn: isNonMobile ? undefined : "span 4",
          },
        }}
      >
        {(projects || []).map((project) => (
          <Card
            key={project._id}
            sx={{
              backgroundColor: theme.palette.background.alt,

              borderRadius: "1rem",

              p: "1rem",
            }}
          >
            <CardContent>
              <Typography variant="h4" fontWeight="bold">
                {project.title}
              </Typography>

              <Typography
                sx={{
                  mt: "1rem",
                }}
                color={theme.palette.secondary[300]}
              >
                {project.description}
              </Typography>

              <Typography
                sx={{
                  mt: "1rem",
                }}
              >
                Status: {project.status}
              </Typography>

              <Typography
                sx={{
                  mt: "0.5rem",
                }}
              >
                Deadline: {project.deadline}
              </Typography>
              <Box mt="1.5rem" display="flex" gap="1rem">
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => handleMarkCompleted(project._id)}
                >
                  Complete
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => openDeleteConfirmation(project._id)}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Projects;
