/**
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */

import { getUserById } from '../services/user.service.js'
import { verifyToken } from '../utils/jwt.js'


export async function authorize(req, res, next) {

    const authHeader = req.headers['authorization']

    if(!authHeader.startsWith("Bearer"))
        return res.status(400).send({error: {message: "invalid header"}})

    const token = authHeader.split(' ')[1]

    const {payload} = verifyToken(token)

    if(!payload)
        return res.status(401).send({error: {message: "invalid token"}})

    const [user] = await getUserById(payload.id)

    if(!user)
        return res.status(400).send({error:{message: "invalid token"}})

    req.user = user
    next()
}

