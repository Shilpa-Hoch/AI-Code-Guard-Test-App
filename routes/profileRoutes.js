
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Intentionally vulnerable: no ownership or authorization check
router.get("/profile/:userId", (req, res) => {
  const userId = req.params.userId;

  const query = "SELECT * FROM users WHERE id = ?";

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(results[0]);
  });
});

module.exports = router;
