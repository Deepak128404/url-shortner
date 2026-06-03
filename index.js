import express from "express";
import { log } from "node:console";
import userRoutes from "./routes/user.routes.js"

const port = process.env.port || 4001

const app = express()
app.use(express.json())

app.use('/api/user', userRoutes)

app.listen(port, () => {
    console.log(`app is listening on port ${port}`)
})
