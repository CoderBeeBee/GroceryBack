import { Request, Response } from "express";
import { updateSettingsService } from "../services/update.service.ts";
import { invalidateSettingsCache } from "../services/get.service.ts";


export const updateSettings = async (req:Request,res:Response)=>{

    await invalidateSettingsCache()

    // await updateSettingsService()

    res.status(200).json({message:'Success'})
}