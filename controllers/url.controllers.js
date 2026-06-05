import { createShortenUrlPostRequestBodySchema, updateShortenUrlPatchRequestBodySchema } from "../validations/url.validation.js"
import { createUrl, getTargetUrlByShortCode, getAllUrlsByUser, deleteCodeByUserId, updateUrlsByUserId  } from "../services/url.service.js"
import { nanoid } from "nanoid"
import { error } from "node:console"
import { ur } from "zod/locales"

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

const userUrls = async (req, res) => {
    const {id} = req.user

    const allUrls = await getAllUrlsByUser(id)

    res.status(200).send(allUrls)
} 

const deleteUrl = async(req, res) => {
    const { shortCode } = req.params
    const {id} = req.user
    console.log(shortCode)
    const deleteId = await deleteCodeByUserId(shortCode, id)

    if(deleteId.length === 0)
        return res.status(404).send({error: {message: "url not found"}})

    return res.status(201).send({success: true,
        message: "url deleted successfully"
    })
}

const updateUrl = async(req, res) => {
    // console.log(req.body)
    const userId = req.user.id
    const validationResult = await updateShortenUrlPatchRequestBodySchema.safeParseAsync(req.body)
    if (!validationResult.success) 
        return res.status(400).json({ error: 
        {
            message: validationResult.error.issues,
        },
    });
    
    const  {code, url} = validationResult.data
    
    const result = await updateUrlsByUserId({code, url}, userId)
    if(!result.success)
        return res.status(404).send({error: {message: "not found"}})

    return res.status(200).send({success: true})
}


export default {
    createShortenUrl,
    redirectUserToTarget,
    userUrls,
    deleteUrl,
    updateUrl
}
