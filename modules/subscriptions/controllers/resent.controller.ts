import { Request, Response } from "express"
import { resentVerificationService } from "../services/resent.service.ts"



export const resentVerificationEmail = async (req: Request, res: Response) => {
	const { email, token,locale } = req.body

    await resentVerificationService(email,token,locale)

	return res.status(200).json({ message: 'The Activation Link has been resent' })
}