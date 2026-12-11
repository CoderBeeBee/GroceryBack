import { Router } from "express";
import { getSettings } from "../controllers/get.controller.ts";
import { updateSettings } from "../controllers/update.controller.ts";



const router = Router()

router.get('/get-settings',getSettings)
router.put('/create-setting',updateSettings)

export default router