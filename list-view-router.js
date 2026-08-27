const { Router } = require("express");
const taskStore = require("./task-store.js");

const router = Router();

// Accepts true/false as well as completed/incomplete for readability.
const STATUS_VALUES = {
  true: true,
  false: false,
  completed: true,
  incomplete: false,
};

// GET /tasks -> list every task
router.get("/", function (req, res) {
  res.json(taskStore.all());
});

// GET /tasks/status/:isCompleted -> list tasks filtered by completion
router.get("/status/:isCompleted", function (req, res) {
  const { isCompleted } = req.params;
  const status = STATUS_VALUES[isCompleted.toLowerCase()];

  if (status === undefined) {
    return res.status(400).json({
      error: "isCompleted must be one of: true, false, completed, incomplete",
    });
  }

  res.json(taskStore.findByStatus(status));
});

// GET /tasks/:id -> view one specific task
router.get("/:id", function (req, res) {
  const { id } = req.params;
  const task = taskStore.findById(id);

  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }

  res.json(task);
});

module.exports = router;
