import mongoose from "mongoose";

const ActivitySchema =
  new mongoose.Schema(
    {
      action: {
        type: String,
        required: true,
      },

      user: {
        type: String,
        required: true,
      },
    },

    {
      timestamps: true,
    }
  );

const Activity = mongoose.model(
  "Activity",
  ActivitySchema
);

export default Activity;