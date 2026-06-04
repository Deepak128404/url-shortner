import {signupPostRequestBodySchema, loginPostRequestBodySchema} from "../validations/user.validation.js"
import {hashPasswordWithSalt} from "../utils/hash.js" 
import { getUserByEmail, createNewUser, getFullUserWithEmail} from "../services/user.service.js"
import { createToken } from "../utils/jwt.js"
import { log } from "node:console"

const health = async(req, res) => {
    // console.log(req.body);
    res.status(200).send({message: 'app is healthy'})
} 

const signup = async (req,res) => {
const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body)

    if(!validationResult.success)
        return res.status(400).send({error: {message: validationResult.error.format()}})

    const {firstName, lastName, email, password} = validationResult.data

    const existingUser = await getUserByEmail(email)

    if(existingUser)
        return res.status(400).send({error: {message: "user with this email already exists"}})

    const { salt, password:hashedPassword } = hashPasswordWithSalt(password)
    const [user] = await createNewUser(firstName, lastName, email, hashedPassword, salt) 

    return res.status(201).send({data: {userId: user.id, userEmail: user.email}})
}

const login = async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body)

    if(!validationResult.success)
        return res.status(400).send({error: {message: validationResult.error.format()}})

    const {email,password} = validationResult.data

    const existingUser = await getFullUserWithEmail(email)

    if(!existingUser)
        return res.status(400).send({error: {message: "invaid credentials"}})

    const {salt, password: hashedPassword} = hashPasswordWithSalt(password, existingUser.salt)

    if(existingUser.password !== hashedPassword)
        return res.status(400).send({error: {message: "invalid credentials"}})

    const token = createToken({id: existingUser.id})

    return res.status(200).send({token})
}

export default { 
    signup,
    health,
    login
 }
