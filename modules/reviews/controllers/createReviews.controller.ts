import { Request, Response } from "express"
import Review from "../model/ReviewModel.ts"

export const createReview = async (req: Request, res: Response) => {
    const data = req.validatedBody

    const newReviews = new Review(data)

    await newReviews.save()

    return res.status(201).json({ message: 'reviewComplete' })
}