require("dotenv").config();

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD.replace(/\s/g, ""),
  },
});

async function testGmail() {
  try {
    await transporter.verify();

    console.log("SUCCESS: Gmail SMTP authentication working!");
  } catch (error) {
    console.log("FAILED: Gmail SMTP authentication");
    console.log(error.message);
  }
}

testGmail();