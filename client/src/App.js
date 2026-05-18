import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { themeSettings } from "theme";

import Layout from "scenes/layout";
import Dashboard from "scenes/dashboard";

import Projects from "scenes/projects";
import Users from "scenes/users";
import Activity from "scenes/activity";
import Workspace from "scenes/workspace";

import Analytics from "scenes/analytics";
import Reports from "scenes/reports";
import Insights from "scenes/insights";
import Metrics from "scenes/metrics";

import Team from "scenes/team";
import Performance from "scenes/performance";
import Employees from "scenes/employees";

import Login from "scenes/login";
import Register from "scenes/register";

import ProtectedRoute from "components/ProtectedRoute";
import Profile from "scenes/profile";
import Settings from "scenes/settings";

// EMPLOYEE MODULE
import EmployeeLogin from "scenes/employee/login";
import EmployeeRegister from "scenes/employee/register";
import EmployeeLayout from "scenes/employee/layout";
import EmployeeDashboard from "scenes/employee/dashboard";
import EmployeeTasks from "scenes/employee/tasks";
import EmployeePerformance from "scenes/employee/performance";
import EmployeeProfile from "scenes/employee/profile";
import EmployeeSettings from "scenes/employee/settings";
import EmployeeProtectedRoute from "components/EmployeeProtectedRoute";

function App() {
  const mode = useSelector((state) => state.global.mode);

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return (
    <div className="app">
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <ThemeProvider theme={theme}>
          <CssBaseline />

          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ROOT ROUTE */}
            <Route
              path="/"
              element={
                localStorage.getItem("token") ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* PROTECTED ROUTES */}
            <Route
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/projects" element={<Projects />} />

              <Route path="/users" element={<Users />} />

              <Route path="/activity" element={<Activity />} />

              <Route path="/workspace" element={<Workspace />} />

              <Route path="/analytics" element={<Analytics />} />

              <Route path="/reports" element={<Reports />} />

              <Route path="/insights" element={<Insights />} />

              <Route path="/metrics" element={<Metrics />} />

              <Route path="/team" element={<Team />} />
              <Route path="/performance" element={<Performance />} />
              <Route path="/employees" element={<Employees />} />
            </Route>

            {/* EMPLOYEE PUBLIC ROUTES */}
            <Route path="/employee/login" element={<EmployeeLogin />} />
            <Route path="/employee/register" element={<EmployeeRegister />} />

            {/* EMPLOYEE PROTECTED ROUTES */}
            <Route
              element={
                <EmployeeProtectedRoute>
                  <EmployeeLayout />
                </EmployeeProtectedRoute>
              }
            >
              <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
              <Route path="/employee/tasks" element={<EmployeeTasks />} />
              <Route path="/employee/performance" element={<EmployeePerformance />} />
              <Route path="/employee/profile" element={<EmployeeProfile />} />
              <Route path="/employee/settings" element={<EmployeeSettings />} />
            </Route>
          </Routes>
        </ThemeProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
