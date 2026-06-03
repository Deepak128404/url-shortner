import { Router } from "express";
import contollers from "../controllers/user.controllers.js"

const router = Router()


router.get('/health', contollers.health)


router.post('/signup', contollers.signup)

export default router