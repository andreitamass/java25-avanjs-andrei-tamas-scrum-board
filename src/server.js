import { app } from "./app.js";

const PORT = 3000

//Servern startar på port 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})