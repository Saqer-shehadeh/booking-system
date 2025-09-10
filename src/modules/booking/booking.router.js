// ===== Booking Routes =====
// POST    /bookings              --> [USER] Create a new booking
// GET     /bookings              --> [ADMIN] Get all bookings with pagination
// GET     /bookings/my           --> [USER] Get my bookings with pagination
// GET     /bookings/:id          --> [ADMIN] Get booking by ID
// PUT     /bookings/:id          --> [ADMIN] Update booking
// DELETE  /bookings/:id          --> [ADMIN] Delete booking
// PATCH   /bookings/:id/status   --> [ADMIN] Change status of a booking (e.g., confirm/cancel)

// NOTE:
// If the ADMIN updates a booking, don't forget to:
// 1. Fetch the user who owns the booking.
// 2. Send them an email using the sendEmail utility.
//    Example: "Your booking on [date] at [time] has been updated."


import {Router} from "express"
import asyncHandler from "../../utils/asyncHandler.js"
import * as controller from "./booking.controller.js"
import authenticateJWT from "../../middlewares/authMiddleware.js"
import ROLES from "../../../database/roles.js"

const router=Router()

// في مشكلة بالداتا بيس لازم امحاها وارجع اعيدها فحطيت الادمن بقدر ينشر كمان 
router.post("/",authenticateJWT([ROLES.USER,ROLES.ADMIN]),asyncHandler(controller.createBooking))
router.get("/",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.getAllBookings))
router.get("/my",authenticateJWT([ROLES.USER,ROLES.ADMIN]),asyncHandler(controller.getMyBookings))
router.get("/:id",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.getBooking))
router.put("/:id",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.updateBooking))
router.delete("/:id",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.deleteBooking))
router.patch("/:id/status",authenticateJWT([ROLES.ADMIN]),asyncHandler(controller.updateStatus))

export default router
