// license.js
const crypto = require("crypto");

function generateLicenseKey(userId, secretKey) {
  const payload = `${userId}:${Date.now()}`;
  const signature = crypto.createHmac("sha256", secretKey).update(payload).digest("hex");
  return Buffer.from(`${payload}:${signature}`).toString("base64");
}

function verifyLicenseKey(key, secretKey) {
  try {
    const decoded = Buffer.from(key, "base64").toString("utf8");
    const [userId, timestamp, signature] = decoded.split(":");

    const validSig = crypto.createHmac("sha256", secretKey)
                           .update(`${userId}:${timestamp}`)
                           .digest("hex");

    const isValid = signature === validSig;

    // Optional: check expiration (30 days)
    const issuedAt = parseInt(timestamp, 10);
    const now = Date.now();
    const maxAge = 90 * 24 * 60 * 60 * 1000; // 90 days
    const isNotExpired = now - issuedAt <= maxAge;

    return isValid && isNotExpired;
  } catch (err) {
    return false;
  }
}

module.exports = {
  generateLicenseKey,
  verifyLicenseKey
};
