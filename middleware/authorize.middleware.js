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

    const { id } = await verifyToken(token)
    // console.log(id)
    if(!id)
        return res.status(401).send({error: {message: "invalid token"}})

    const user = await getUserById(id)

    // console.log(user);
    

    if(!user)
        return res.status(400).send({error:{message: "invalid token"}})

    req.user = user
    next()
}

