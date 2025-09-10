import User from "../../../database/models/user.model.js"
import { AppError } from "../../utils/AppError.js"

export const getAllUsers=async()=>{
    const users=await User.findAll()
    return users
}
export const getUserById=async(id)=>{
    const user=await User.findByPk(id)
    return user
}
export const updateUser=async(id,data)=>{
    const updated=await User.update(data,{where:{id}})
    return updated
}
export const deleteUser=async(id)=>{
    const deleted=await User.destroy({where:{id}})
    if(deleted===0){
        throw new AppError("error during deletion")
    }
    return deleted
}
