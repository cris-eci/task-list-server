const express = require("express");
const listViewRouter = require("./list-view-router.js");
const listEditRouter = require("./list-edit-router.js");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/tasks", listViewRouter);
app.use("/tasks", listEditRouter);

app.listen(PORT, () => {
  console.log(`Task list server listening on http://localhost:${PORT}`);
});
