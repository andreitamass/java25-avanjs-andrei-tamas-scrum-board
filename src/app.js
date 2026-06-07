import express from "express"
import cors from "cors"
import { taskRouter } from "./routes/route.js";

const app = express();

//Gör om inkommande JSON till JavaScript-objekt
app.use(express.json())

app.use(cors())

// "/tasks" skickas till taskRouter
app.use("/tasks", taskRouter) //REST API

export { app }