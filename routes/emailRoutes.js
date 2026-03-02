const express = require("express");
require("dotenv").config();
const router = express.Router();
const nodemailer = require("nodemailer") ;

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

 async function sendEmail( subject, text, html = null){
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to : "aayush6b12@gmail.com",
      subject,
      text,
      html,
    });
    console.log("Email sent successfully to:", to);
  } catch (err) {
    console.error("Error sending email:", err);
  }
};






router.post("/", async (req, res) => {
  try {
    const {  subject, text, html } = req.body;

    await sendEmail( subject, text, html);

    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (err) {
    console.error("Error in /send-email route:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});


module.exports = router ;