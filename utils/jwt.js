import jwt from "jsonwebtoken"
import { log } from "node:console"
import "dotenv/config"

export function createToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET)
}

export async function verifyToken(token){
  
    const payload =  jwt.verify(token, process.env.JWT_SECRET)
    return payload

}