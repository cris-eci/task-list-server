const express = require("express");
const taskStore = require("./task-store.js");

const app = express();
const PORT = 3000;

app.get("/tasks", (req, res) => {
  res.json(taskStore.all());
});

app.listen(PORT, () => {
  console.log(`Task list server listening on http://localhost:${PORT}`);
});
