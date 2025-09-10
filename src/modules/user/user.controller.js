import * as userService from "./user.service.js"

export const getAllUsers=async(req,res,next)=>{
    const users=await userService.getAllUsers()
    res.status(200).json({
        msg:"users returned succesfuly",
        users
    })
}
export const getUser=async(req,res,next)=>{
    const user=await userService.getUser(req.params.id)
    res.status(200).json(user)
}
export const updateUser=async(req,res,next)=>{
    const updated=await userService.updateUser(req.params.id,req.body)
    res.status(200).json(updated)
}
export const deleteUser=async(req,res,next)=>{
    const deleted=await userService.deleteUser(req.params.id)
    res.status(200).json("deleted")
}
