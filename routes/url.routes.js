import { Router } from "express"
import { authorize } from "../middleware/authorize.middleware.js"
import { isLoggedIn } from "../middleware/loggedin.middleware.js"
import urlControllers from "../controllers/url.controllers.js" 
import { url } from "node:inspector"

const router = Router()

router.post('/shorten', authorize, isLoggedIn, urlControllers.createShortenUrl)
router.get('/urls', authorize, isLoggedIn, urlControllers.userUrls )
router.patch('/update', authorize, isLoggedIn, urlControllers.updateUrl)
// since it's a dynamic route it needs to be at last same in the index file
router.get('/:shortCode', urlControllers.redirectUserToTarget)
router.delete('/:shortCode', authorize, isLoggedIn, urlControllers.deleteUrl)
export default router
