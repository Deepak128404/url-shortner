import { error } from "console"
import crypto from "crypto"


export function hashPasswordWithSalt(password, userSalt=undefined) {
    if(!password) throw new Error('password is required')

    const salt = userSalt ?? crypto.randomBytes(256).toString('hex')
    const hashedPassword = crypto.createHmac('sha256', salt).update(password).digest('hex')

    return {salt, password: hashedPassword}
}