import { Request, Response } from "express";
import { verifyRegistrationService } from "../services/verify.service.ts";



export const verifyRegistration = async (req:Request,res:Response)=>{
    const {email,code} = req.body

    console.log(email,code);
    await verifyRegistrationService(email,code)
    
    return res.status(200).json({message:"ACCOUNT_VERIFIED"})
}