import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import clientRoutes from "./routes/client.js";
import generalRoutes from "./routes/general.js";
import managementRoutes from "./routes/management.js";
import salesRoutes from "./routes/sales.js";
import authRoutes from "./routes/auth.js";

// data imports
import User from "./models/User.js";
import Product from "./models/Project.js";
import ProductStat from "./models/ProductStat.js";
import Transaction from "./models/Transaction.js";
import OverallStat from "./models/OverallStat.js";
import AffiliateStat from "./models/AffiliateStat.js";
import {
  dataUser,
  dataProduct,
  dataProductStat,
  dataTransaction,
  dataOverallStat,
  dataAffiliateStat,
} from "./data/index.js";
import userRoutes from "./routes/user.js"
// import workspaceRoutes from "./routes/workspace.js"
import taskRoutes from "./routes/task.js"
import projectRoutes from "./routes/project.js"
import teamRoutes from "./routes/team.js"
import activityRoutes from "./routes/activity.js"
import analyticsRoutes from "./routes/analytics.js"
import reportRoutes from "./routes/report.js";
import insightRoutes from "./routes/insight.js";
import overviewRoutes from "./routes/overview.js";
import userManagementRoutes from "./routes/userManagement.js";
import performanceRoutes from "./routes/performance.js"
import employeeAuthRoutes from "./routes/employeeAuth.js";
import employeeTaskRoutes from "./routes/employeeTask.js";
import employeeDashboardRoutes from "./routes/employeeDashboard.js";
import employeeProfileRoutes from "./routes/employeeProfile.js";
import employeeApprovalRoutes from "./routes/employeeApproval.js";
import notificationRoutes from "./routes/notification.js";

/* CONFIGURATION */
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://YOUR_FRONTEND.vercel.app",
    ],
    credentials: true,
  })
);

/* ROUTES */
app.use("/client", clientRoutes);
app.use("/general", generalRoutes);
app.use("/management", managementRoutes);
app.use("/sales", salesRoutes);
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
// app.use("/workspace", workspaceRoutes);
app.use("/task", taskRoutes);
app.use("/project", projectRoutes);
app.use("/team", teamRoutes);
app.use("/activity", activityRoutes);
app.use("/analytics", analyticsRoutes);
app.use("/report", reportRoutes);
app.use("/insight", insightRoutes);
app.use("/overview", overviewRoutes);
app.use("/user-management", userManagementRoutes);
app.use("/performance", performanceRoutes)
app.use("/employee/auth", employeeAuthRoutes);
app.use("/employee/task", employeeTaskRoutes);
app.use("/employee/dashboard", employeeDashboardRoutes);
app.use("/employee/profile", employeeProfileRoutes);
app.use("/employee/approval", employeeApprovalRoutes);
app.use("/notifications", notificationRoutes);

/* MONGOOSE SETUP */
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Error:");
    console.log(error);
  });

  app.get("/", (req, res) => {
  res.send("Backend Running");
});

/* ROUTES */
app.use("/client", clientRoutes);
app.use("/general", generalRoutes);