import * as authService from "./auth.service.js"

export const register=async(req,res,next)=>{
    const user=await authService.register(req.body)
    res.status(201).json({
        msg:"user registered succesfuly",
        user
    })
}
export const login=async(req,res,next)=>{
    const token=await authService.login(req.body)
    
    res.status(200).json({
        msg:"login succesful",
        token
    })
}
export const confirmEmail=async(req,res,next)=>{
    const confirmed=await authService.confirmEmail(req.body)
    res.status(200).json({
        msg:"email confirmed",
        confirmed
    })
}
export const resendCode=async(req,res,next)=>{
    const sent=await authService.resendCode(req.body.email)
    res.status(200).json({
        msg:"code resent",
        sent
    })
}
