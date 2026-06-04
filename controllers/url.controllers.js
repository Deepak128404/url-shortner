import { createShortenUrlPostRequestBodySchema } from "../validations/url.validation.js"
import { db } from "../db/db.js"
import { urlsTable } from "../models/index.js"
import { nanoid } from "nanoid"

const createShortenUrl = async (req, res) => {
    // assuming that i have logged in middleare

    const userId = req.user.id    

    console.log(`i'm inside the controller ${userId }`)
    const validationResult = await createShortenUrlPostRequestBodySchema.safeParseAsync(req.body)

    if(!validationResult.success)
        return res.status(400).send({error: {message: validationResult.error.format()}})

    const { url, code } = validationResult.data

    const shortCode =  code ?? nanoid(6)
    
    const [result] = await db.insert(urlsTable).values({
        shortCode,
        target: url,
        userId,
    }).returning({
        urlId: urlsTable.id,
        shortCode: urlsTable.shortCode,
        url: urlsTable.target,
        userId: urlsTable.userId
    })

    return res.status(201).send( result ) // todo lateron
}

export default {
    createShortenUrl
}