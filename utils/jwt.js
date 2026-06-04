import jwt from "jsonwebtoken"

export function createToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET)
}

export function verifyToken(token){
   try {
    const payload =  jwt.verify(token, process.env.JWT_SECRET)
    return payload
   } catch (error) {
    return null
   }
}