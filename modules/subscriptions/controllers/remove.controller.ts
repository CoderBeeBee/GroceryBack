import { Request, Response } from "express"
import { removeSubscriberService } from "../services/remove.service.ts"

export const removeSubscriber = async (req: Request, res: Response) => {
	const { email, token } = req.body

	await removeSubscriberService(email,token)

	return res.status(200).json({
		message: 'Subscriber successfully deleted',
	})
}