/**
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */

export async function isLoggedIn(req, res, next) {
    const userId = req.user.id
    // console.log(`this is the userId: ${userId}`)
    if(!userId)
        return res.status(401).send({error: {message: "forbidden"}})

    next()
}