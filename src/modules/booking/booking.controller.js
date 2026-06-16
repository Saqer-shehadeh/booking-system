import * as bookingService from "./booking.service.js"

export const createBooking=async(req,res,next)=>{
    const booking=await bookingService.createBooking(req.user.id,req.body)
    res.status(201).json({
        msg:"booking created",
        booking
    })
}
export const getAllBookings=async(req,res,next)=>{
    const {page,limit}=req.query
    const bookings=await bookingService.getAllBookings(page,limit)
    res.status(200).json(bookings)
}

export const getMyBookings=async(req,res,next)=>{
    const {page,limit}=req.query
    const bookings=await bookingService.getMyBookings(req.user.id,page,limit)
    res.status(200).json(bookings)
}

export const getBooking=async(req,res,next)=>{
    const booking=await bookingService.getBooking(req.params.id)
    res.status(200).json(booking)
}
export const updateBooking=async(req,res,next)=>{
    const updated=await bookingService.updateBooking(req.params.id,req.body)
    res.status(200).json(updated)
}
export const deleteBooking=async(req,res,next)=>{
    const deleted=await bookingService.deleteBooking(req.params.id)
    res.status(200).json("deleted")
}
export const updateStatus=async(req,res,next)=>{
    const updated=await bookingService.updateStatus(req.params.id,req.body.status)
    res.status(200).json(updated)
}
