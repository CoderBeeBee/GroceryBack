import { Router } from "express";
import { getSettings } from "../controllers/settingsControllers.ts";



const router = Router()

router.get('/get-settings',getSettings)

export default router