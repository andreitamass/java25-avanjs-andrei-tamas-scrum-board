import { Router } from "express";
import { getAllTasks, updateTask, createTask, deleteTask } from "../backend/db.controller.js";
//REST API för HTTP, hämtas via requests

export const taskRouter = Router()

//GET hämtar alla tasks
taskRouter.get("/", (req, res) => {
    const tasks = getAllTasks()

    res.json(tasks)
})

//POST skapar ny task
taskRouter.post("/", (req, res) => {
    const tasks = req.body
    createTask(tasks)
    res.json(tasks)

})

//PATCH uppdaterar en task
taskRouter.patch("/:id", (req, res) => {
    const id = req.params.id
    const task = req.body
    task.id = id
    updateTask(task)
    res.json(task)

})

//DELETE tar bort ny task
taskRouter.delete("/:id", (req, res) => {
    const id = req.params.id
    deleteTask(id)
    res.json(id)
})