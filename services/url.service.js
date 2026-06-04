import { eq } from "drizzle-orm"
import { db } from "../db/db.js"
import { urlsTable } from "../models/index.js"


export async function createUrl(shortCode, target, userId) {
    const [result] = await db.insert(urlsTable).values({
        shortCode,
        target,
        userId,
    }).returning({
        urlId: urlsTable.id,
        shortCode: urlsTable.shortCode,
        url: urlsTable.target,
        userId: urlsTable.userId
    })

    return result
}


export async function getTargetUrlByShortCode(shortCode) {
    const [result] = await db.select({
        targetUrl: urlsTable.target
    }).from(urlsTable).where(eq(urlsTable.shortCode, shortCode))
    return result
}