
const { exec } = require("child_process");

exports.pingHost = (req, res) => {
  const host = req.query.host;

  // Intentionally vulnerable: user input passed to shell command
  exec(`ping -c 1 ${host}`, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: "Ping failed" });
    }

    return res.json({ output: stdout });
  });
};
