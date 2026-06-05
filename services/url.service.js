import { and, eq } from "drizzle-orm"
import { db } from "../db/db.js"
import { urlsTable, userTable } from "../models/index.js"
import { success } from "zod"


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

export async function getAllUrlsByUser(userId) {
    // select url from urlTable where userId = userId
    const allUrls = await db.select().from(urlsTable).where(eq(urlsTable.userId, userId))
    return allUrls
}

export async function deleteCodeByUserId(shortCode, userId){
   const deleteResult = await db.delete(urlsTable).where(and(
        eq(urlsTable.shortCode, shortCode),
        eq(urlsTable.userId, userId)
    )).returning({id: urlsTable.id})

    return deleteResult
}

export async function updateUrlsByUserId(data, userId){
    // console.log(`calling updateUrl with:`, data)
    const dbData = {
        ...(data.url && { target: data.url }),
        ...(data.code && { shortCode: data.code }),
    }

   try {
     await db.update(urlsTable).set(dbData).where(eq(urlsTable.userId, userId))
     return {success: true}
   } catch (error) {
        return {success: false, error: error.message}
   }
}
