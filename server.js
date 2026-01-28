const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// root endpoint
app.get("/", (req, res) => {
  res.send("Node app is running ✅ Try /api/hello");
});

// one demo API
app.get("/api/hello", (req, res) => {
  res.json({
    status: "success",
    message: "Hello from Demo Node API running in Docker ✅",
    time: new Date().toISOString()
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on port ${PORT}`);
});

