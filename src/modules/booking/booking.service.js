import * as bookingQuery from "./booking.data.js"
import * as userQuery from "../user/user.data.js"
import { AppError } from "../../utils/AppError.js"
import {sendEmail} from "../../utils/email/nodemailer.js"
import { getPagingData } from "../../utils/pagination.js"
export const createBooking=async(userId,data)=>{
    const booking=await bookingQuery.createBooking({...data,userId})
    return booking
}


export const getAllBookings=async(page=1,limit=10)=>{
    const data=await bookingQuery.getAllBookings(page,limit)
    return getPagingData(data,page,limit)
}

export const getMyBookings=async(userId,page=1,limit=10)=>{
    const data=await bookingQuery.getMyBookings(userId,page,limit)
    return getPagingData(data,page,limit)
}

export const getBooking=async(id)=>{
    const booking=await bookingQuery.getBookingById(id)
    if(!booking){
        throw new AppError("booking not found",400)
    }
    return booking
}

export const updateBooking=async(id,data)=>{
    const booking=await bookingQuery.getBookingById(id)
    if(!booking){
        throw new AppError("booking not found",400)
    }
    const updated=await bookingQuery.updateBooking(id,data)
    const user=await userQuery.getUserById(booking.userId)
    if(user?.email){
            await sendEmail({
        to: user.email,
        subject: "Booking updated",
        html: `Your booking on ${booking.date} at ${booking.time} has been updated.`
    })
    }
    return updated
}

export const deleteBooking=async(id)=>{
    const booking=await bookingQuery.getBookingById(id)
    console.log(booking);
    
    if(!booking){
        throw new AppError("booking not found",400)
    }
    await bookingQuery.deleteBooking(id)
    const user=await userQuery.getUserById(booking.userId)
    if(user?.email){
        await sendEmail({
            to:user.email,
            subject:"Booking deleted",
            html:`Your booking on ${booking.date} at ${booking.time} has been deleted.`}
        )
    }
    return true
}

export const updateStatus=async(id,status)=>{
    const booking=await bookingQuery.getBookingById(id)
    if(!booking){
        throw new AppError("booking not found",400)
    }
    const updated=await bookingQuery.updateBooking(id,{status})
    const user=await userQuery.getUserById(booking.userId)
    if(user?.email){
                    await sendEmail({
        to: user.email,
        subject: "Booking status changed",
        html: `Your booking on ${booking.date} at ${booking.time} is now ${status}.`
    })
    }
    return updated
}
