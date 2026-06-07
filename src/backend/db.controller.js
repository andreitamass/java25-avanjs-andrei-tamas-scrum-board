import * as statements from "./db.statements.js"
//Controller kommunicerar med routes

//all Hämtar alla rader från databasen
export function getAllTasks() {
    return statements.getAllTasksStatements.all()
}

//run = UPDATE, INSERT, DELETE
export function createTask (tasks) {
    return statements.createTaskStatements.run(
        tasks.title,
        tasks.description,
        tasks.category,
        tasks.status,
        tasks.person,
        tasks.timestamp
    )
}

export function updateTask(tasks) {
    return statements.updateTasksStatements.run(
        tasks.status,
        tasks.person,
        tasks.id
    )
}

export function deleteTask(id) {
    return statements.DeleteTasksStatements.run(
        id
    )
}