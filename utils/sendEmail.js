// server/utils/sendEmail.js
// This is a basic helper file as requested
const sendEmail = async (email, message) => {
    console.log(`Sending email to ${email}: ${message}`);
    // You could use nodemailer here later
    return true;
};

module.exports = sendEmail;
