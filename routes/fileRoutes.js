
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Intentionally vulnerable: user controls the file path
router.get("/download", (req, res) => {
  const filename = req.query.filename;

  const filePath = path.join(
    __dirname,
    "../uploads",
    filename
  );

  fs.readFile(filePath, (err, data) => {
    if (err) {
      return res.status(404).json({ error: "File not found" });
    }

    res.send(data);
  });
});

module.exports = router;
