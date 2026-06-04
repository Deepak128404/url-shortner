import express from "express";
import userRoutes from "./routes/user.routes.js"
import urlRoutes from "./routes/url.routes.js"

const port = process.env.port || 4001

const app = express()
app.use(express.json())

app.use('/api/user', userRoutes)
app.use(urlRoutes)

app.listen(port, () => {
    console.log(`app is listening on port ${port}`)
})
