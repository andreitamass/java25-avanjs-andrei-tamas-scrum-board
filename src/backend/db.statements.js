import { db } from "./db.config.js"

//Skapar ny task
export const createTaskStatements = db.prepare(`
    INSERT INTO tasks (
        title,
        description,
        category,
        status,
        person,
        timestamp
    )

    VALUES (?, ?, ?, ?, ?, ?) 


`) // kör frågentecken
//Hämtar task
export const getAllTasksStatements = db.prepare(`
        SELECT * FROM tasks
    `)

//Uppdaterar task 
export const updateTasksStatements = db.prepare(`
    UPDATE tasks
    SET status = ?, person = ?
    WHERE id = ?
    `)

//Tar bort task
export const DeleteTasksStatements = db.prepare(`
    DELETE FROM tasks
    WHERE id = ?
    `)