
const mongoose = require("mongoose");

const adminPasswordResetSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    otpHash: {
      type: String,
      default: null
    },

    expiresAt: {
      type: Date,
      default: null
    },

    attempts: {
      type: Number,
      default: 0
    },

    lastSentAt: {
      type: Date,
      default: null
    },

    verifiedAt: {
      type: Date,
      default: null
    },

    resetTokenHash: {
      type: String,
      default: null
    },

    resetTokenExpiresAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "AdminPasswordReset",
  adminPasswordResetSchema
);