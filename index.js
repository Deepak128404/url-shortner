import express from "express";
import { log } from "node:console";

const port = process.env.port || 4001

const app = express()
app.use(express.json())

app.get('/health', async(req, res) => {
    console.log(req.body);
    
    res.status(200).send({message: 'app is healthy'})
} )

app.listen(port, () => {
    console.log(`app is listening on port ${port}`)
})
