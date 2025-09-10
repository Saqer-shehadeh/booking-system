import User from "C:\\Users\\saqer\\OneDrive\\Desktop\\secondproject\\booking-system-starter\\database//models//user.model.js";
import Booking from "C:\\Users\\saqer\\OneDrive\\Desktop\\secondproject\\booking-system-starter\\database\\models//booking.model.js";

User.hasMany(Booking, { foreignKey: "userId" });
Booking.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE" });
