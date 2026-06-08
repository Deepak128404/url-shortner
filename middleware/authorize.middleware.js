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

   try {
     const { id } = await verifyToken(token)
   } catch (error) {
    console.error('failed to verify token',error)
   }
    // console.log(id)
    if(!id)
        return res.status(401).send({error: {message: "invalid token"}})

    try {
        const user = await getUserById(id)
    } catch (error) {
        console.error('failed to get user by id', error)
    }

    // console.log(user);    

    if(!user)
        return res.status(400).send({error:{message: "invalid token"}})

    req.user = user
    next()
}

