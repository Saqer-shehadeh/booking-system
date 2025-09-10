import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import authRouter from "./modules/auth/auth.router.js";
import userRouter from "./modules/user/user.router.js";
import bookingRouter from "./modules/booking/booking.router.js";

export function init(express, app) {
  app.use(express.json());


  app.use("/auth", authRouter);          // Auth routes for login/register/confirm email
  app.use("/users", userRouter);          // User management routes
  app.use("/bookings", bookingRouter);    // Booking system routes

  app.use(globalErrorHandler);
}
