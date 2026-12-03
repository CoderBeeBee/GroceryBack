import { Request, Response } from "express"
import Settings from "../model/SettingsModel.ts"
import { CustomError } from "../../../utils/customError.ts"


const getSettings = async (req:Request,res:Response)=>{
    const settings = await Settings.findOne()
    
    
    if(!settings) throw new CustomError({message:'Settings not found', statusCode:404})
    return res.status(200).json({settings})
}

export {
    getSettings
}