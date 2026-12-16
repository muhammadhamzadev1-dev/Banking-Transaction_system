// import { Resend } from "resend";

// // Initialize Resend only when needed
// function getResendClient() {
//   const apiKey = process.env.RESEND_API_KEY;

//   if (!apiKey) {
//     throw new Error("RESEND_API_KEY is missing. Please check your .env file.");
//   }

//   return new Resend(apiKey);
// }

// // Verify email configuration
// async function verifyEmailConnection() {
//   try {
//     getResendClient();

//     console.log("Resend email service configured successfully!");

//     return true;
//   } catch (error) {
//     console.error("Email configuration error:", error.message);
//     return false;
//   }
// }

// // Send email
// async function sendEmail(to, subject, text, html) {
//   try {
//     const resend = getResendClient();

//     console.log("Sending email to:", to);

//     const { data, error } = await resend.emails.send({
//       from: "Backend Transaction System <onboarding@resend.dev>",
//       to: [to],
//       subject,
//       text,
//       html,
//     });

//     if (error) {
//       console.error("Email sending failed:", error);
//       throw new Error(error.message);
//     }

//     console.log("Email sent successfully!");
//     console.log("Email ID:", data.id);

//     return data;
//   } catch (error) {
//     console.error("Email service error:", error.message);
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

// Common email sending function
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

// Transaction email
async function sendTransactionEmail(userEmail, name, amount, toAccount) {
  const subject = "Bank Transaction Successful";

  const text = `
Hello ${name},

Your transaction has been completed successfully.

Transaction Details:

Amount: ${amount}
Transferred To: ${toAccount}

Thank you for banking with us.

Regards,
Backend Transaction System
`;

  const html = `
    <div style="font-family: Arial; padding: 20px; color: #333;">

      <h2 style="color: green;">
        Transaction Successful!
      </h2>

      <p>Hello ${name},</p>

      <p>
        Your bank transaction has been completed successfully.
      </p>

      <div style="background: #f4f4f4; padding: 15px; border-radius: 8px;">

        <h3>Transaction Details</h3>

        <p>
          <strong>Amount:</strong> ${amount}
        </p>

        <p>
          <strong>Transferred To:</strong> ${toAccount}
        </p>

      </div>

      <p>Thank you for banking with us.</p>

      <p>
        Regards,<br>
        Backend Transaction System
      </p>

    </div>
  `;

  return await sendEmail(userEmail, subject, text, html);
}

// Export email service
const emailService = {
  sendEmail,
  sendRegisterationEmail,
  sendTransactionEmail,
  verifyEmailConnection,
};

export default emailService;
