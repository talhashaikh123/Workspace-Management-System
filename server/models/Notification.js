import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    // who triggered the notification
    sender: {
      type: String,
      required: true,
    },

    // receiverId — either an Employee _id or "admin"
    receiver: {
      type: String,
      required: true,
    },

    // receiverModel — "Employee" or "Admin"
    receiverModel: {
      type: String,
      enum: ["Employee", "Admin"],
      default: "Admin",
    },

    type: {
      type: String,
      enum: [
        "employee_registered",
        "employee_approved",
        "employee_rejected",
        "task_assigned",
        "task_started",
        "task_completed",
        "task_review",
      ],
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    // optional reference to related document
    refId: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

const Notification = mongoose.model("Notification", NotificationSchema);

export default Notification;
