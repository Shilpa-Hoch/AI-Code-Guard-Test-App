
const express = require("express");
const router = express.Router();

// Intentionally vulnerable: user input rendered as HTML
router.get("/comment", (req, res) => {
  const comment = req.query.text || "";

  res.send(`
    <html>
      <body>
        <h2>User Comment</h2>
        <div>${comment}</div>
      </body>
    </html>
  `);
});

module.exports = router;
