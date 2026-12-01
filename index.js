import express from "express";
import connectdb from "./config/db.js";

const app = express();

// middleware
app.use(express.json());

await connectdb();

// Simulated database
const tasks = [
  { id: 1, title: "Learn Node.js", status: "pending" },
  { id: 2, title: "Learn Express.js", status: "in-progress" },
  { id: 3, title: "Build a REST API", status: "pending" },
];

// helper
const sendError = (res, status, message) => {
  res.status(status).json({ error: message });
};

// GET ALL TASKS
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// GET A SPECIFIC TASK
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return sendError(res, 404, "Task not found");
  }
  res.json(task);
});

// POST - Créer une nouvelle tâche
app.post("/tasks", (req, res) => {
  const { title, status } = req.body;

  // Validation basique
  if (!title) {
    return sendError(res, 400, "Title is required");
  }

  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    title,
    status: status || "pending", // valeur par défaut si non fournie
  };

  tasks.push(newTask);
  res.status(201).json(newTask); // 201 = Created
});

// PUT - Remplacer entièrement une tâche
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, status } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return sendError(res, 404, "Task not found");
  }

  if (!title || !status) {
    return sendError(res, 400, "Title and status are required");
  }

  // On remplace toute la tâche
  tasks[taskIndex] = { id, title, status };

  res.json(tasks[taskIndex]);
});

// PATCH - Modifier partiellement une tâche
app.patch("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, status } = req.body;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return sendError(res, 404, "Task not found");
  }

  // On ne modifie que les champs envoyés
  if (title !== undefined) task.title = title;
  if (status !== undefined) task.status = status;

  res.json(task);
});

// DELETE - Supprimer une tâche
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return sendError(res, 404, "Task not found");
  }

  // Supprime 1 élément à l'index trouvé
  const deletedTask = tasks.splice(taskIndex, 1);

  res.status(200).json({ message: "Task deleted", task: deletedTask[0] });
});

// ⚠️ cette ligne DOIT être présente et non commentée, sinon = clean exit
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
