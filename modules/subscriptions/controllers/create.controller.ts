import { Request, Response } from "express"
import { createSubscriberService } from "../services/create.service.ts"
import { createSubscriptionSchemaType } from "../schemas/createSubscription.schema.ts"


export const createSubscriber = async (req: Request, res: Response) => {
    const { email, locale } = req.validatedBody as unknown as createSubscriptionSchemaType
   
    await createSubscriberService({email,locale})

    return res.status(201).json({ message: 'Success' })
}