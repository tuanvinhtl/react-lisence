// index.js
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const { generateLicenseKey, verifyLicenseKey } = require("./license");

const app = express();
app.use(bodyParser.json());

const SECRET_KEY = process.env.SECRET_KEY;

// POST /generate (for testing – in real use, protect this route!)
app.post("/generate", (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "userId is required" });

  const licenseKey = generateLicenseKey(userId, SECRET_KEY);
  res.json({ licenseKey });
});

// POST /validate
app.post("/validate", (req, res) => {
  const { licenseKey } = req.body;
  if (!licenseKey) return res.status(400).json({ error: "licenseKey is required" });

  const isValid = verifyLicenseKey(licenseKey, SECRET_KEY);
  res.json({ valid: isValid });
});

const port = process.env.PORT || 3005;
app.listen(port, () => {
  console.log(`✅ License service running on http://localhost:${port}`);
});
