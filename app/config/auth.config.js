// app/config/auth.config.js
export default {
  secret: process.env.JWT_SECRET || "your-secret-key",
};
