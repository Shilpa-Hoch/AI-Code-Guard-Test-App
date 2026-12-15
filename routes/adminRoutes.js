
const express = require("express");
const router = express.Router();

// Intentionally vulnerable: no authentication or authorization
router.get("/admin/users", async (req, res) => {
  try {
    const users = await getAllUsers();
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
