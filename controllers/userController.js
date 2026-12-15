
const db = require("../config/db");

exports.getUserByEmail = (req, res) => {
  const email = req.query.email;

  // Intentionally vulnerable SQL query
  const query =
    "SELECT * FROM users WHERE email = '" + email + "'";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }

    return res.json(results);
  });
};
