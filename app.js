const express = require("express");
const listViewRouter = require("./list-view-router.js");

const app = express();
const PORT = 3000;

app.use("/tasks", listViewRouter);

app.listen(PORT, () => {
  console.log(`Task list server listening on http://localhost:${PORT}`);
});
