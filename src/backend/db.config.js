//Startar SQLite via import, samt skapar databasen och tabellerna

import { DatabaseSync } from "node:sqlite"

const db = new DatabaseSync("./app.db"); //Skapar databasen i app.db

//Skapar tabell om den inte finns "IF NOT EXISTS"
db.exec(` 
    CREATE TABLE IF NOT EXISTS tasks(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL, 
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        status TEXT NOT NULL,
        person TEXT,
        timestamp TEXT NOT NULL
    )
`)

console.log("Database started")

export { db }