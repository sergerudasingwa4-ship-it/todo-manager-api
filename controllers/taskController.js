import Task from "../models/Task.js";

//CREATE TASKS

export const createTask = async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;

    const task = await Task.create({
      title,
      description,
      completed,
      priority,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//GET ALL TASKS

export const getTasks = async (req, res) => {
  try {
    // On utilise Task.find() pour récupérer TOUTES les tâches de la base de donnés
    const tasks = await Task.find();

    // On renvoie les tâches avec un statut 200 (OK)
    res.status(200).json(tasks);
  } catch (error) {
    // En cas d'erreur serveur, on renvoie un statut 500
    res.status(500).json({ message: error.message });
  }
};
