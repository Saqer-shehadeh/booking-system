// ===== Auth Routes =====
// POST   /auth/register       --> Register a new user
// POST   /auth/login          --> Login and get a JWT token
// POST   /auth/confirm        --> Confirm email
// POST   /auth/resend-code    --> Resend email confirmation code (optional)
// POST   /auth/forgot-password --> Send reset code to email (💡 Bonus)
// POST   /auth/reset-password  --> Reset password using code (💡 Bonus)


import {Router} from "express"
import asyncHandler from "../../utils/asyncHandler.js"
import * as controller from "./auth.controller.js"

const router=Router()

router.post("/register",asyncHandler(controller.register))
router.post("/login",asyncHandler(controller.login))
router.post("/confirm",asyncHandler(controller.confirmEmail))
router.post("/resend-code",asyncHandler(controller.resendCode))

export default router
