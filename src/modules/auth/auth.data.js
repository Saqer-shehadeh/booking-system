import User from "../../../database/models/user.model.js"

export const createUser=async(user)=>{
    const newUser=await User.create(user)
    return newUser
}
export const findUserByEmail=async(email)=>{
    const user=await User.findOne({where:{email}})
    return user
}
export const updateUser=async(id,data)=>{
    const updated=await User.update(data,{where:{id}})
    return updated
}
