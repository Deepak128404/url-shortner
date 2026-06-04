import { createShortenUrlPostRequestBodySchema } from "../validations/url.validation.js"
import { createUrl, getTargetUrlByShortCode  } from "../services/url.service.js"
import { nanoid } from "nanoid"
import { error, log } from "node:console"

const createShortenUrl = async (req, res) => {

    const userId = req.user.id    

    // console.log(`i'm inside the controller ${userId }`)
    const validationResult = await createShortenUrlPostRequestBodySchema.safeParseAsync(req.body)

    if(!validationResult.success)
        return res.status(400).send({error: {message: validationResult.error.format()}})

    const { url, code } = validationResult.data

    const shortCode =  code ?? nanoid(6)
    
    const result = await createUrl(shortCode, url, userId)
    return res.status(201).send( result ) // todo lateron
}

const redirectUserToTarget = async (req, res) => {
    const { shortCode } = req.params

    // console.log(shortCode);
    
    const {targetUrl} = await getTargetUrlByShortCode(shortCode)
    // console.log(targetUrl)

    if(!targetUrl) 
        return res.status(404).send({error: {message: "target url not found"}})

    return res.status(301).redirect(targetUrl)
} 

export default {
    createShortenUrl,
    redirectUserToTarget
}