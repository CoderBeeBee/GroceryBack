import { Request, Response } from "express"
import { resendCodeService } from "../services/resendCode.service.ts"


export const resendCode = async (req:Request,res:Response)=>{
    const {email} = req.body

    await resendCodeService(email)
    return res.status(200).json({message:'RESEND_SUCCESS'})
}