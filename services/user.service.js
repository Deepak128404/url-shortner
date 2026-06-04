import {db} from "../db/db.js"
import { userTable } from "../models/user.model.js"
import { eq } from "drizzle-orm"

export async function getUserByEmail(email) {
    const [user] = await db
    .select({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        email: userTable.lastName
        })
    .from(userTable)
    .where(eq(userTable.email, email))
    
    return user
}

export async function getUserById(id) {
    const [user] = await db
    .select({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        email: userTable.lastName
        })
    .from(userTable)
    .where(eq(userTable.id, id))
    
    return user
}

export async function getFullUserWithEmail(email) {
    const [user] = await db
    .select({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        email: userTable.lastName,
        salt: userTable.salt,
        password: userTable.password
        })
    .from(userTable)
    .where(eq(userTable.email, email))
    
    return user
}

export async function createNewUser(firstName, lastName, email, password, salt) {
    const user = await db.insert(userTable).values({
        firstName,
        lastName,
        email,
        password,
        salt,
    }).returning({
        id: userTable.id,
        firstName: userTable.firstName,
        lastName: userTable.lastName,
        email: userTable.email
        })

    return user
}

