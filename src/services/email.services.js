const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
/**
 * -- send registration email--
 */
async function sendRegistrationEmail(userEmail,name){
    const subject = 'Welcome to Backend Ledger!';
    const text = `Hello ${name},\n\nThank you for registering with Backend Ledger! We're excited to have you on board.\n\nBest regards,\nThe Backend Ledger Team`;
    const html  = `<p>Hello ${name},</p><p>Thank you for registering with Backend Ledger! We're excited to have you on board.</p><p>Best regards,<br>The Backend Ledger Team</p>`;
    await sendEmail(userEmail, subject, text, html);
}

/**
 * -- send transaction email--
 */
async function sendTransactionEmail(userEmail, name, amount, toAccount){
  const subject = 'Transaction Notification';
  const text = `Hello ${name},\n\nA transaction has been made with the following details:\n\nAmount: ${amount}\nTo Account: ${toAccount}\n\nBest regards,\nThe Backend Ledger Team`;
  const html  = `<p>Hello ${name},</p><p>A transaction has been made with the following details:</p><ul><li>Amount: ${amount}</li><li>To Account: ${toAccount}</li></ul><p>Best regards,<br>The Backend Ledger Team</p>`;
  await sendEmail(userEmail, subject, text, html);
}

/**
 * -- send transaction failure email--
 */
async function sendTransactionFailureEmail(userEmail, name, amount, toAccount){
  const subject = 'Transaction Failure Notification';
  const text = `Hello ${name},\n\nWe regret to inform you that a transaction has failed with the following details:\n\nAmount: ${amount}\nTo Account: ${toAccount}\n\nPlease check your account and try again.\n\nBest regards,\nThe Backend Ledger Team`;
  const html  = `<p>Hello ${name},</p><p>We regret to inform you that a transaction has failed with the following details:</p><ul><li>Amount: ${amount}</li><li>To Account: ${toAccount}</li></ul><p>Please check your account and try again.</p><p>Best regards,<br>The Backend Ledger Team</p>`;
  await sendEmail(userEmail, subject, text, html);
}
module.exports = {sendRegistrationEmail, sendTransactionEmail, sendTransactionFailureEmail};
