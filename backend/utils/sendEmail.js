// Email sending disabled for development.
// This version prevents Nodemailer from running and avoids all Gmail/password issues.

module.exports = async function sendOrderEmail(order, user) {
  console.log("---------------------------------------------------");
  console.log(" EMAIL DISABLED (development mode)");
  console.log(" Order ID:", order._id);
  console.log(" User Email:", user.email);
  console.log("---------------------------------------------------");
  
  // Pretend email sent successfully
  return true;
};
