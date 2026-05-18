import React from "react";
import { Navigate } from "react-router-dom";

const EmployeeProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("employeeToken");
  const employee = JSON.parse(localStorage.getItem("employee") || "{}");

  if (!token) {
    return <Navigate to="/employee/login" replace />;
  }

  // If somehow a pending employee has a token (shouldn't happen with new flow, but guard anyway)
  if (employee?.approvalStatus && employee.approvalStatus !== "Approved") {
    localStorage.removeItem("employeeToken");
    localStorage.removeItem("employee");
    return <Navigate to="/employee/login" replace />;
  }

  return children;
};

export default EmployeeProtectedRoute;
