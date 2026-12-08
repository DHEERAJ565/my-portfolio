const express = require("express");

const crypto = require("crypto");

const nodemailer = require("nodemailer");

const bcrypt = require("bcryptjs");

const { rateLimit } = require("express-rate-limit");

const Admin = require("../models/Admin");

const AdminPasswordReset = require(
  "../models/AdminPasswordReset"
);

const router = express.Router();

// ==========================================
// 1. EMAIL CONFIGURATION
// ==========================================

// server.js maps your existing EMAIL_USER and
// EMAIL_APP_PASSWORD variables to SMTP_USER and SMTP_PASS.

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }

});

// ==========================================
// 2. RATE LIMITING
// ==========================================

const forgotLimiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  limit: 5,

  standardHeaders: true,

  legacyHeaders: false

});

const verifyLimiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  limit: 10,

  standardHeaders: true,

  legacyHeaders: false

});

const resetLimiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  limit: 5,

  standardHeaders: true,

  legacyHeaders: false

});

// ==========================================
// 3. COMMON CONFIGURATION
// ==========================================

const genericMessage =
  "If the registered admin email exists, an OTP will be sent.";

// ==========================================
// 4. EMAIL VALIDATION
// ==========================================

function normalizeEmail(value) {

  if (typeof value !== "string") {
    return "";
  }

  return value.trim().toLowerCase();

}

function isValidEmail(email) {

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

// ==========================================
// 5. FORGOT PASSWORD - SEND OTP
// ==========================================

router.post(
  "/forgot",
  forgotLimiter,
  async (req, res) => {

    try {

      const email = normalizeEmail(req.body.email);

      // Validate email

      if (!isValidEmail(email)) {

        return res.status(400).json({

          success: false,

          message: "Please enter a valid email address."

        });

      }

      // Check whether admin exists

      const admin = await Admin.findOne({ email });

      // Do not reveal whether the admin account exists.

      if (!admin) {

        return res.status(200).json({

          success: true,

          message: genericMessage

        });

      }

      // ======================================
      // CHECK RESEND COOLDOWN
      // ======================================

      const existing = await AdminPasswordReset.findOne({
        email
      });

      if (
        existing?.lastSentAt &&
        Date.now() - existing.lastSentAt.getTime() < 60_000
      ) {

        return res.status(200).json({

          success: true,

          message: genericMessage

        });

      }

      // ======================================
      // GENERATE SIX-DIGIT OTP
      // ======================================

      const otp = String(
        crypto.randomInt(100000, 1000000)
      );

      // Hash OTP before saving

      const otpHash = await bcrypt.hash(otp, 10);

      const now = new Date();

      // ======================================
      // SAVE OTP IN MONGODB
      // ======================================

      await AdminPasswordReset.findOneAndUpdate(

        {
          email
        },

        {
          $set: {

            otpHash,

            expiresAt: new Date(
              now.getTime() + 10 * 60 * 1000
            ),

            attempts: 0,

            verifiedAt: null,

            resetTokenHash: null,

            resetTokenExpiresAt: null,

            lastSentAt: now

          }

        },

        {
          upsert: true,

          new: true,

          setDefaultsOnInsert: true
        }

      );

      // ======================================
      // SEND OTP THROUGH GMAIL
      // ======================================

      try {

        await transporter.sendMail({

          from:
            process.env.MAIL_FROM ||
            process.env.SMTP_USER,

          to: email,

          subject: "Admin Password Reset OTP",

          text: `
Your portfolio admin password reset OTP is:

${otp}

This OTP is valid for 10 minutes.

Do not share this OTP with anyone.
          `,

          html: `

            <div style="
              font-family:Arial,sans-serif;
              max-width:500px;
              margin:auto;
              padding:30px;
              background:#10091f;
              color:#ffffff;
              border-radius:12px;
            ">

              <h2 style="color:#67e8f9">
                Password Reset
              </h2>

              <p>
                You requested to reset your portfolio
                admin password.
              </p>

              <p>
                Your verification OTP is:
              </p>

              <h1 style="
                color:#67e8f9;
                letter-spacing:10px;
                text-align:center;
                padding:15px;
                background:#211536;
                border-radius:10px;
              ">
                ${otp}
              </h1>

              <p>
                This OTP expires in
                <b>10 minutes</b>.
              </p>

              <p style="color:#fca5a5">
                Never share this OTP with anyone.
              </p>

              <hr style="border-color:#35264f">

              <p style="color:#a78bfa">
                DHEERAJ GOLLA | PORTFOLIO ADMIN
              </p>

            </div>

          `

        });

      } catch (mailError) {

        // Remove the reset record if email delivery fails.

        await AdminPasswordReset.deleteOne({
          email
        });

        throw mailError;

      }

      console.log(
        "Password reset OTP email sent to:",
        email
      );

      return res.status(200).json({

        success: true,

        message: genericMessage

      });

    } catch (error) {

      console.error(
        "Forgot password error:",
        error.message
      );

      return res.status(500).json({

        success: false,

        message: "Unable to send OTP. Please try again."

      });

    }

  }
);

// ==========================================
// 6. VERIFY OTP
// ==========================================

router.post(
  "/verify",
  verifyLimiter,
  async (req, res) => {

    try {

      const email = normalizeEmail(req.body.email);

      const otp = String(
        req.body.otp || ""
      ).trim();

      // Validate input

      if (!isValidEmail(email)) {

        return res.status(400).json({

          success: false,

          message: "Invalid email address."

        });

      }

      if (!/^\d{6}$/.test(otp)) {

        return res.status(400).json({

          success: false,

          message: "Enter a valid six-digit OTP."

        });

      }

      // Find reset record

      const reset = await AdminPasswordReset.findOne({
        email
      });

      if (!reset || !reset.otpHash) {

        return res.status(400).json({

          success: false,

          message: "Invalid or expired OTP."

        });

      }

      // ======================================
      // CHECK OTP EXPIRATION
      // ======================================

      if (
        !reset.expiresAt ||
        reset.expiresAt.getTime() <= Date.now()
      ) {

        return res.status(400).json({

          success: false,

          message: "OTP has expired. Request a new OTP."

        });

      }

      // ======================================
      // LIMIT INCORRECT ATTEMPTS
      // ======================================

      if (reset.attempts >= 5) {

        return res.status(429).json({

          success: false,

          message: "Too many incorrect attempts. Request a new OTP."

        });

      }

      // ======================================
      // COMPARE OTP
      // ======================================

      const isValid = await bcrypt.compare(
        otp,
        reset.otpHash
      );

      if (!isValid) {

        reset.attempts += 1;

        await reset.save();

        return res.status(400).json({

          success: false,

          message: "Incorrect OTP."

        });

      }

      // ======================================
      // GENERATE RESET TOKEN
      // ======================================

      const resetToken = crypto
        .randomBytes(32)
        .toString("hex");

      const resetTokenHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

      // ======================================
      // SAVE VERIFIED RESET SESSION
      // ======================================

      reset.otpHash = null;

      reset.verifiedAt = new Date();

      reset.resetTokenHash = resetTokenHash;

      reset.resetTokenExpiresAt = new Date(
        Date.now() + 10 * 60 * 1000
      );

      await reset.save();

      console.log(
        "Password reset OTP verified:",
        email
      );

      return res.status(200).json({

        success: true,

        message: "OTP verified successfully.",

        resetToken

      });

    } catch (error) {

      console.error(
        "OTP verification error:",
        error.message
      );

      return res.status(500).json({

        success: false,

        message: "OTP verification failed."

      });

    }

  }
);

// ==========================================
// 7. RESET PASSWORD
// ==========================================

router.post(
  "/reset",
  resetLimiter,
  async (req, res) => {

    try {

      const email = normalizeEmail(req.body.email);

      const resetToken = String(
        req.body.resetToken || ""
      );

      const newPassword = String(
        req.body.newPassword || ""
      );

      const confirmPassword = String(
        req.body.confirmPassword || ""
      );

      // ======================================
      // VALIDATE EMAIL
      // ======================================

      if (!isValidEmail(email)) {

        return res.status(400).json({

          success: false,

          message: "Invalid email address."

        });

      }

      // ======================================
      // VALIDATE PASSWORD
      // ======================================

      if (
        newPassword.length < 8 ||
        Buffer.byteLength(newPassword, "utf8") > 72
      ) {

        return res.status(400).json({

          success: false,

          message: "Password must contain at least 8 characters and cannot exceed 72 bytes."

        });

      }

      if (newPassword !== confirmPassword) {

        return res.status(400).json({

          success: false,

          message: "Passwords do not match."

        });

      }

      // ======================================
      // VALIDATE RESET TOKEN FORMAT
      // ======================================

      if (!/^[a-f0-9]{64}$/i.test(resetToken)) {

        return res.status(400).json({

          success: false,

          message: "Password reset authorization is missing or invalid."

        });

      }

      // ======================================
      // FIND RESET RECORD
      // ======================================

      const reset = await AdminPasswordReset.findOne({
        email
      });

      if (!reset || !reset.resetTokenHash) {

        return res.status(400).json({

          success: false,

          message: "Password reset session is invalid."

        });

      }

      // ======================================
      // CHECK VERIFICATION AND EXPIRATION
      // ======================================

      if (
        !reset.verifiedAt ||
        !reset.resetTokenExpiresAt ||
        reset.resetTokenExpiresAt.getTime() <= Date.now()
      ) {

        return res.status(400).json({

          success: false,

          message: "Password reset session has expired. Start again."

        });

      }

      // ======================================
      // VERIFY RESET TOKEN
      // ======================================

      const suppliedHash = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

      const storedHash = reset.resetTokenHash;

      const isTokenValid = crypto.timingSafeEqual(

        Buffer.from(suppliedHash, "hex"),

        Buffer.from(storedHash, "hex")

      );

      if (!isTokenValid) {

        return res.status(400).json({

          success: false,

          message: "Invalid password reset authorization."

        });

      }

      // ======================================
      // CONSUME RESET TOKEN
      // ======================================

      // This atomic update ensures that the same reset
      // token cannot be used more than once.

      const consumedReset =
        await AdminPasswordReset.findOneAndUpdate(

          {
            email,

            resetTokenHash: storedHash,

            verifiedAt: {
              $ne: null
            },

            resetTokenExpiresAt: {
              $gt: new Date()
            }

          },

          {
            $set: {

              resetTokenHash: null,

              resetTokenExpiresAt: null

            }

          },

          {
            new: true
          }

        );

      if (!consumedReset) {

        return res.status(400).json({

          success: false,

          message: "Reset token is invalid or has already been used."

        });

      }

      // ======================================
      // FIND ADMIN ACCOUNT
      // ======================================

      const admin = await Admin.findOne({
        email
      }).select("_id email");

      if (!admin) {

        return res.status(404).json({

          success: false,

          message: "Admin account not found."

        });

      }

      // ======================================
      // HASH NEW PASSWORD
      // ======================================

      const hashedPassword = await bcrypt.hash(
        newPassword,
        12
      );

      // ======================================
      // UPDATE ADMIN PASSWORD
      // ======================================

      // Your Admin.js uses the field named "password".

      const updateResult = await Admin.updateOne(

        {
          _id: admin._id
        },

        {
          $set: {

            password: hashedPassword

          }

        }

      );

      if (updateResult.matchedCount !== 1) {

        throw new Error(
          "Unable to update admin password."
        );

      }

      // ======================================
      // DELETE USED RESET RECORD
      // ======================================

      await AdminPasswordReset.deleteOne({
        email
      });

      console.log(
        "Admin password updated successfully:",
        email
      );

      // ======================================
      // SUCCESS RESPONSE
      // ======================================

      return res.status(200).json({

        success: true,

        message: "Password reset successfully. Please log in with your new password."

      });

    } catch (error) {

      console.error(
        "Password reset error:",
        error.message
      );

      return res.status(500).json({

        success: false,

        message: "Unable to reset password. Please try again."

      });

    }

  }
);

// ==========================================
// 8. EXPORT ROUTER
// ==========================================

module.exports = router;