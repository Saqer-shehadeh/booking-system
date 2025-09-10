import Booking from "../../../database/models/booking.model.js"
import { AppError } from "../../utils/AppError.js"
import { getPagination } from "../../utils/pagination.js"
export const createBooking=async(data)=>{
    const booking=await Booking.create(data)
    return booking
}
export const getAllBookings=async(page,limit)=>{
    const {limit:pageLimit,offset}=getPagination(page,limit)
    const bookings=await Booking.findAndCountAll({
        limit:pageLimit,
        offset
    })
    return bookings
}
export const getMyBookings=async(userId,page,limit)=>{
    const {limit:pageLimit,offset}=getPagination(page,limit)
    const bookings=await Booking.findAndCountAll({
        where:{userId},
        limit:pageLimit,
        offset
    })
    return bookings
}
export const getBookingById=async(id)=>{
    const booking=await Booking.findByPk(id)
    return booking
}
export const updateBooking=async(id,data)=>{
    const updated=await Booking.update(data,{where:{id}})
    return updated
}
export const deleteBooking=async(id)=>{
    const deleted=await Booking.destroy({where:{id}})
    if(deleted===0){
        throw new AppError("error during deletion")
    }
    return deleted
}
