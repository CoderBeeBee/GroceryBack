import { Request, Response } from "express"
import { CustomError } from "../../../utils/customError.ts"
import { getSettingsService } from "../services/get.service.ts"


const getSettings = async (req:Request,res:Response)=>{

    const settings = await getSettingsService()
    
  
    if(!settings) throw new CustomError({message:'Settings not found', statusCode:404})
    return res.status(200).json({settings})
}

export {
    getSettings
}