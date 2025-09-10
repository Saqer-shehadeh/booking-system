import * as userQuery from "./user.data.js"
import { AppError } from "../../utils/AppError.js"

export const getAllUsers=async()=>{
    const users=await userQuery.getAllUsers()
    return users
}
export const getUser=async(id)=>{
    const user=await userQuery.getUserById(id)
    if(!user){
        throw new AppError("user not found",400)
    }
    return user
}
export const updateUser=async(id,data)=>{
    const user=await userQuery.getUserById(id)
    if(!user){
        throw new AppError("user not found",400)
    }
    const updated=await userQuery.updateUser(id,data)
    return updated
}
export const deleteUser=async(id)=>{
    const user=await userQuery.getUserById(id)
    if(!user){
        throw new AppError("user not found",400)
    }
    await userQuery.deleteUser(id)
    return true
}
