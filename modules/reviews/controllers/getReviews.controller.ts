import type { Request, Response } from 'express'
import { getReviewsService } from '../services/getReviews.service.ts'





export const getReviews = async (req: Request, res: Response) => {
	
	
	
	const reviews = await getReviewsService()

	res.status(200).json(reviews)
}


