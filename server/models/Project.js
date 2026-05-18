import mongoose from "mongoose";

const ProjectSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
      },

      description: {
        type: String,
      },

      status: {
        type: String,
        enum: [
          "Planning",
          "In Progress",
          "Completed",
        ],

        default: "Planning",
      },

      progress: {
        type: Number,
        default: 0,
      },

      deadline: {
        type: String,
      },

      createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    },

    {
      timestamps: true,
    }
  );

const Project = mongoose.model(
  "Project",
  ProjectSchema
);

export default Project;