import { Request, Response } from "express"
import { verifySubscriberService } from "../services/verify.service.ts"


export const verifySubscriber = async (req: Request, res: Response) => {
    const { email, token } = req.body

   await verifySubscriberService(email,token)

    return res.status(200).json({ message: 'Subscription verified', isVerified: true })
}