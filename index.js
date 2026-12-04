import express from "express";
import connectdb from "./config/db.js";
import { createTask, getTasks } from "./controllers/taskController.js";
import Task from "./models/Task.js";
import mongoose from "mongoose";

const app = express();

// middleware
app.use(express.json());

await connectdb();

// helper
const sendError = (res, status, message) => {
  res.status(status).json({ error: message });
};

// GET -  Recupérer toutes les tâches
app.get("/tasks", getTasks);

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

app.post("/tasks", createTask);
// PUT - Remplacer entièrement une tâche
app.put("/tasks/:id", async (req, res) => {
  try {
    const { title, status } = req.body;

    // On vérifie que les champs requis sont présents
    if (!title || !status) {
      return sendError(res, 400, "Title and status are required");
    }

    // On cherche et met à jour la tâche dans MongoDB
    // { new: true } permet de renvoyer la tâche modifiée et non l'ancienne
    // { overwrite: true } (ou runValidators) simule un remplacement complet
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, status },
      { new: true, overwrite: true, runValidators: true },
    );

    if (!updatedTask) {
      return sendError(res, 404, "Task not found");
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PATCH - Modifier partiellement une tâche
app.patch("/tasks/:id", async (req, res) => {
  try {
    // On met à jour uniquement les champs envoyés dans le body
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return sendError(res, 404, "Task not found");
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Supprimer une tâche
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifie si l'ID est un ObjectId MongoDB valide avant de chercher
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return sendError(res, 400, "Invalid Task ID format");
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return sendError(res, 404, "Task not found");
    }

    res.status(200).json({ message: "Task deleted", task: deletedTask });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ⚠️ cette ligne DOIT être présente et non commentée, sinon = clean exit
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
