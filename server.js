
const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

// Intentionally insecure: hardcoded JWT secret
const JWT_SECRET = "test-secret-123";

app.post("/login", (req, res) => {
  const { username } = req.body;

  const token = jwt.sign(
    { username },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

app.get("/", (req, res) => {
  res.send("AI Code Guard Test Application");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
