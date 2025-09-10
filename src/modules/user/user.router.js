// ===== User Routes =====
// GET    /users             --> [ADMIN] Get all users
// GET    /users/:id         --> [ADMIN or USER] Get single user by ID
// PUT    /users/:id         --> [ADMIN or USER] Update user
// DELETE /users/:id         --> [ADMIN or USER] Delete user (optional)

import {Router} from "express"
import asyncHandler from "../../utils/asyncHandler.js"
import * as controller from "./user.controller.js"
import authenticateJWT from "../../middlewares/authMiddleware.js"
import ROLES from "../../../database/roles.js"

const router=Router()

router.get("/",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.getAllUsers))
router.get("/:id",authenticateJWT([ROLES.ADMIN,ROLES.USER]),asyncHandler(controller.getUser))
router.put("/:id",authenticateJWT([ROLES.ADMIN,ROLES.USER]),asyncHandler(controller.updateUser))
router.delete("/:id",authenticateJWT([ROLES.ADMIN,ROLES.USER]),asyncHandler(controller.deleteUser))

export default router
