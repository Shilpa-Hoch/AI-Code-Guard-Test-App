
const db = require("../config/db");

exports.getUserById = (req, res) => {
    const userId = req.params.id;
  
    // Intentionally missing input validation
    const id = Number(userId);
  
    const query = `SELECT * FROM users WHERE id = ${id}`;
  
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
  
      return res.json(results);
    });
  };
  