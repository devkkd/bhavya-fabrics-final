#!/usr/bin/env node

/**
 * Admin Creation Script
 * Creates/Updates admin credentials in .env file
 */

require("dotenv").config();
const fs = require("fs");
const path = require("path");

// Get credentials from command line or use defaults
const args = process.argv.slice(2);
const email = args[0] || process.env.ADMIN_EMAIL || "bhavya@gmail.com";
const password = args[1] || process.env.ADMIN_PASSWORD || "Admin@123";

const envPath = path.join(__dirname, "../.env");

console.log("");
console.log("========================================");
console.log("🔐 ADMIN CREATION SCRIPT");
console.log("========================================");
console.log("");

// Validate input
if (!email || !password) {
  console.error("❌ Email and password are required!");
  console.error("Usage: node create-admin.js <email> <password>");
  console.error("Example: node create-admin.js admin@example.com SecurePassword123");
  process.exit(1);
}

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  console.error("❌ Invalid email format!");
  process.exit(1);
}

// Password validation
if (password.length < 6) {
  console.error("❌ Password must be at least 6 characters!");
  process.exit(1);
}

try {
  // Read current .env
  let envContent = fs.readFileSync(envPath, "utf8");

  // Check if admin credentials exist
  const adminEmailRegex = /^ADMIN_EMAIL=.*/m;
  const adminPasswordRegex = /^ADMIN_PASSWORD=.*/m;

  const hasAdminEmail = adminEmailRegex.test(envContent);
  const hasAdminPassword = adminPasswordRegex.test(envContent);

  // Update or add credentials
  if (hasAdminEmail) {
    envContent = envContent.replace(
      adminEmailRegex,
      `ADMIN_EMAIL=${email}`
    );
  } else {
    envContent += `\n\nADMIN_EMAIL=${email}`;
  }

  if (hasAdminPassword) {
    envContent = envContent.replace(
      adminPasswordRegex,
      `ADMIN_PASSWORD=${password}`
    );
  } else {
    envContent += `\nADMIN_PASSWORD=${password}`;
  }

  // Write back to .env
  fs.writeFileSync(envPath, envContent, "utf8");

  console.log("✅ Admin credentials updated successfully!");
  console.log("");
  console.log("📧 Email   : " + email);
  console.log("🔑 Password: " + password);
  console.log("");
  console.log("========================================");
  console.log("✨ Admin is ready to login!");
  console.log("========================================");
  console.log("");

} catch (error) {
  console.error("❌ Error updating .env file:");
  console.error(error.message);
  process.exit(1);
}
