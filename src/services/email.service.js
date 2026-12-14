// import nodemailer from "nodemailer";

// // Gmail OAuth2 transporter
// const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 587,
//   secure: false,

//   auth: {
//     type: "OAuth2",
//     user: process.env.EMAIL_USER,
//     clientId: process.env.CLIENT_ID,
//     clientSecret: process.env.CLIENT_SECRET,
//     refreshToken: process.env.REFRESH_TOKEN,
//   },

//   connectionTimeout: 30000,
//   greetingTimeout: 30000,
//   socketTimeout: 60000,
// });

// // Verify Gmail connection
// async function verifyEmailConnection() {
//   try {
//     await transporter.verify();

//     console.log("Gmail SMTP connected successfully!");

//     return true;
//   } catch (error) {
//     console.error("Gmail connection failed:", {
//       message: error.message,
//       code: error.code,
//       command: error.command,
//     });

//     return false;
//   }
// }

// // Send email
// async function sendEmail(to, subject, text, html) {
//   try {
//     console.log("Sending email to:", to);

//     const info = await transporter.sendMail({
//       from: `"Backend Transaction System" <${process.env.EMAIL_USER}>`,
//       to,
//       subject,
//       text,
//       html,
//     });

//     console.log("Email sent successfully!");
//     console.log("Message ID:", info.messageId);
//     console.log("Accepted:", info.accepted);
//     console.log("Rejected:", info.rejected);

//     return info;
//   } catch (error) {
//     console.error("Email sending failed:", {
//       message: error.message,
//       code: error.code,
//       command: error.command,
//     });

//     throw error;
//   }
// }

// // Registration email
// async function sendRegisterationEmail(userEmail, name) {
//   const subject = "Welcome to Backend Transaction System";

//   const text = `
// Hello ${name},

// Thank you for registering at Backend Transaction System.

// Your account has been created successfully.

// Welcome aboard!

// Regards,
// Backend Transaction System
// `;

//   const html = `
//     <div style="font-family: Arial; padding: 20px;">
//       <h2>Welcome ${name}!</h2>

//       <p>
//         Thank you for registering at
//         <strong>Backend Transaction System</strong>.
//       </p>

//       <p>Your account has been created successfully.</p>

//       <p>We are happy to have you with us!</p>

//       <p>Regards,<br>Backend Transaction System</p>
//     </div>
//   `;

//   return await sendEmail(userEmail, subject, text, html);
// }

// // Export email service
// const emailService = {
//   sendEmail,
//   sendRegisterationEmail,
//   verifyEmailConnection,
// };

// export default emailService;

import { Resend } from "resend";

// Initialize Resend only when needed
function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is missing. Please check your .env file.");
  }

  return new Resend(apiKey);
}

// Verify email configuration
async function verifyEmailConnection() {
  try {
    getResendClient();

    console.log("Resend email service configured successfully!");

    return true;
  } catch (error) {
    console.error("Email configuration error:", error.message);
    return false;
  }
}

// Send email
async function sendEmail(to, subject, text, html) {
  try {
    const resend = getResendClient();

    console.log("Sending email to:", to);

    const { data, error } = await resend.emails.send({
      from: "Backend Transaction System <onboarding@resend.dev>",
      to: [to],
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Email sending failed:", error);
      throw new Error(error.message);
    }

    console.log("Email sent successfully!");
    console.log("Email ID:", data.id);

    return data;
  } catch (error) {
    console.error("Email service error:", error.message);
    throw error;
  }
}

// Registration email
async function sendRegisterationEmail(userEmail, name) {
  const subject = "Welcome to Backend Transaction System";

  const text = `
Hello ${name},

Thank you for registering at Backend Transaction System.

Your account has been created successfully.

Welcome aboard!

Regards,
Backend Transaction System
`;

  const html = `
    <div style="font-family: Arial; padding: 20px;">
      <h2>Welcome ${name}!</h2>

      <p>
        Thank you for registering at
        <strong>Backend Transaction System</strong>.
      </p>

      <p>Your account has been created successfully.</p>

      <p>We are happy to have you with us!</p>

      <p>Regards,<br>Backend Transaction System</p>
    </div>
  `;

  return await sendEmail(userEmail, subject, text, html);
}

// Export email service
const emailService = {
  sendEmail,
  sendRegisterationEmail,
  verifyEmailConnection,
};

export default emailService;
