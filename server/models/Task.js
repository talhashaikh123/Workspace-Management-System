import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Assigned", "In Progress", "Paused", "Review", "Completed"],
      default: "Assigned",
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
    },

    assignedToEmployee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    dueDate: {
      type: String,
      default: "",
    },

    // TIMER SYSTEM
    startedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    totalTime: {
      type: Number, // stored in seconds
      default: 0,
    },

    isRunning: {
      type: Boolean,
      default: false,
    },

    lastResumedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", TaskSchema);

export default Task;
