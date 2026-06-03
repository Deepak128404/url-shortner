import { eq } from "drizzle-orm"
import { db }  from "../db/db.js"
import { userTable } from "../models/user.model.js"
import {signupPostRequestBodySchema} from "../validations/signup.validation.js"
import crypto from "crypto"

const health = async(req, res) => {
    // console.log(req.body);
    res.status(200).send({message: 'app is healthy'})
} 

const signup = async (req,res) => {
const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body)

    if(!validationResult.success)
        return res.status(400).send({error: {message: validationResult.error.format()}})

    const {firstName, lastName, email, password} = validationResult.data

    const [existingUser] = await db.select({id: userTable.id}).from(userTable).where(eq(userTable.email, email))

    if(existingUser)
        return res.status(400).send({error: {message: "user with this email already exists"}})

    const salt = crypto.randomBytes(256).toString('hex')
    const hashedPassword = crypto.createHmac('sha256', salt).update(password).digest('hex')
    const [user] = await db.insert(userTable).values({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        salt,
    }).returning({id: userTable.id})

    return res.status(201).send({data: {user}})
}

export default { 
    signup,
    health,
 }