const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },

        role: {
          type: String,
          enum: ["admin", "member"],
          default: "member",
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },

    color: {
      type: String,
      default: "#7C3AED",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);