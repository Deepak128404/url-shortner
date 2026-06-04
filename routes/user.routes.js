import { Router } from "express";
import contollers from "../controllers/user.controllers.js"
import { authorize } from "../middleware/authorize.middleware.js";

const router = Router()

router.get('/health', contollers.health)

router.post('/signup', contollers.signup)
router.post('/login', contollers.login)

export default router
