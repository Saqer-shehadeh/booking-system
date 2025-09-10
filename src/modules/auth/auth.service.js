import * as authQuery from "./auth.data.js"
import { AppError } from "../../utils/AppError.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { sendEmail } from "../../utils/email/nodemailer.js"
import  generateCode  from "../../utils/generateCode.js"

export const register = async ({ name, email, password, role = "student" }) => {
    if (!name || !email || !password) {
        throw new AppError("missing required fields", 400)
    }

    const existingUser = await authQuery.findUserByEmail(email)
    if (existingUser) {
        throw new AppError("email exist", 409)
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const code = generateCode(4)

    await sendEmail({
        to: email,
        subject: "Confirm your email",
        html: `Your confirmation code is ${code}`
    })

    const newUser = await authQuery.createUser({
        name,
        email,
        password: hashedPassword,
        code,
        isConfirmed: false,
        role
    })

    return {
        name: newUser.name,
        email: newUser.email
    }
}
export const login=async({email,password})=>{
    const user=await authQuery.findUserByEmail(email)
    if(!user){
        throw new AppError("invalid credentials",400)
    }
    const match=await bcrypt.compare(password,user.password)
    if(!match){
        throw new AppError("invalid credentials",400)
    }
    if(!user.isConfirmed){
        throw new AppError("please confirm your email",400)
    }
    
    const token=jwt.sign({id:user.id,email:email,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"})
    return token
}
export const confirmEmail=async({email,code})=>{
    const user=await authQuery.findUserByEmail(email)
    if(!user||user.code!=code){
        throw new AppError("invalid code",400)
    }
    user.isConfirmed=true
    await authQuery.updateUser(user.id,{isConfirmed:true})
    return true
}
export const resendCode=async(email)=>{
    const user=await authQuery.findUserByEmail(email)
    if(!user){
        throw new AppError("user not found",400)
    }
    const code = generateCode(4)

    await sendEmail({
        to: email,
        subject: "Confirm your email",
        html: `Your confirmation code is ${code}`
    })
    await authQuery.updateUser(user.id,{code})
    return true
}
