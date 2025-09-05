const express = require('express');
const cors = require('cors');
const { auth } = require("express-oauth2-jwt-bearer");
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = 4000;

// Allow requests from React
app.use(cors());

const checkJwt = auth({
  audience: `api://${process.env.NODE_APP_MSAL_CLIENT_ID}`,   // 👈 API Application ID URI
  issuerBaseURL: `https://sts.windows.net/${process.env.NODE_APP_MSAL_TENANT_ID}`,
  tokenSigningAlg: "RS256",
});

app.get("/api/protected", checkJwt, (req, res) => {
  const groups = req.auth.payload.groups || [];
  const requiredGroupId = process.env.REQUIRED_GROUP_ID;

  if (!groups.includes(requiredGroupId)) {
    return res.status(403).json({ message: "Forbidden - not in required group" });
  }

  res.json({
    message: "Success - User is in required group",
    user: req.auth.payload.name
  });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
