import { Request, Response } from "express";
import { getEmailAddressesService } from "../../services/getEmailAddresses.service.ts";



export const getEmailAddresses = async (req:Request,res:Response)=>{


    const data = await getEmailAddressesService()


    res.status(200).json({status:'success',data})

}