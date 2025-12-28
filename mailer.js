import nodemailer from "nodemailer";
console.log("MAILER EMAIL_PASS:", process.env.EMAIL_PASS);

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // MUST be true for port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((err, succ) => {
  if (err) {
    console.error("Email transporter error:", err);
  } else {
    console.log("Email server is ready to send messages");
  }
});

export const sendMail = async (to, subject, text, html = null) => {
  try {
    const info = await transporter.sendMail({
      from: `"" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log(`email sent to ${to} : ${info}`);
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};
