// In-memory task store shared by the view and edit routers.
const tasks = [
  {
    id: 123456,
    isCompleted: false,
    description: "Walk the dog",
  },
  {
    id: 123457,
    isCompleted: true,
    description: "Buy groceries",
  },
  {
    id: 123458,
    isCompleted: false,
    description: "Finish the Express assignment",
  },
];

function all() {
  return tasks;
}

function findById(id) {
  return tasks.find((task) => String(task.id) === String(id));
}

function findByStatus(isCompleted) {
  return tasks.filter((task) => task.isCompleted === isCompleted);
}

function create({ description, isCompleted = false }) {
  const task = {
    id: Date.now(),
    isCompleted,
    description,
  };
  tasks.push(task);
  return task;
}

function update(id, { description, isCompleted }) {
  const task = findById(id);
  if (!task) {
    return undefined;
  }
  if (description !== undefined) {
    task.description = description;
  }
  if (isCompleted !== undefined) {
    task.isCompleted = isCompleted;
  }
  return task;
}

function remove(id) {
  const index = tasks.findIndex((task) => String(task.id) === String(id));
  if (index === -1) {
    return undefined;
  }
  return tasks.splice(index, 1)[0];
}

module.exports = { all, findById, findByStatus, create, update, remove };
