import mongoose from "mongoose";

const TeamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["Owner", "Admin", "Manager", "Member"],
      default: "Member",
    },

    avatar: {
      type: String,
      default: "",
    },

    // Link back to Employee account (set when auto-created on approval)
    employeeRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },
  },
  { timestamps: true }
);

const Team = mongoose.model("Team", TeamSchema);

export default Team;