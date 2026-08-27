const { Router } = require("express");
const taskStore = require("./task-store.js");

const router = Router();

// POST /tasks -> create a task
router.post("/", function (req, res) {
  const { description, isCompleted } = req.body ?? {};

  if (typeof description !== "string" || description.trim() === "") {
    return res.status(400).json({ error: "description is required" });
  }

  const task = taskStore.create({
    description: description.trim(),
    isCompleted: Boolean(isCompleted),
  });

  res.status(201).json(task);
});

// PUT /tasks/:id -> update one specific task
router.put("/:id", function (req, res) {
  const { id } = req.params;
  const { description, isCompleted } = req.body ?? {};

  if (description === undefined && isCompleted === undefined) {
    return res
      .status(400)
      .json({ error: "provide description and/or isCompleted" });
  }

  const task = taskStore.update(id, { description, isCompleted });

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.json(task);
});

// DELETE /tasks/:id -> delete one specific task
router.delete("/:id", function (req, res) {
  const { id } = req.params;
  const task = taskStore.remove(id);

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.json(task);
});

module.exports = router;
