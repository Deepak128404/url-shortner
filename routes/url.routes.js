import { Router } from "express"
import { authorize } from "../middleware/authorize.middleware.js"
import { isLoggedIn } from "../middleware/loggedin.middleware.js"
import urlControllers from "../controllers/url.controllers.js" 

const router = Router()

router.post('/shorten', authorize, isLoggedIn, urlControllers.createShortenUrl)

// since it's a dynamic route it needs to be at last same in the index file
router.get('/:shortCode', urlControllers.redirectUserToTarget)
export default router
