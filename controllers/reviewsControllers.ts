import type { Request, Response } from 'express'
import Review from '../models/ReviewModel.ts'

const createReview = async (req: Request, res: Response) => {
	const data = req.validatedBody

	const newReviews = new Review(data)

	await newReviews.save()

	return res.status(201).json({ message: 'reviewComplete' })
}

const getReviews = async (req: Request, res: Response) => {
	const reviews = await Review.aggregate([
		{
			$lookup: {
				from: 'users',
				localField: 'author',
				foreignField: '_id',
				as: 'users',
			},
		},
		{
			$unwind: '$users',
		},
        {
            $sort:{createdAt:1}
        },
        {
            $limit:20
        },
        {
            $project:{
                _id:1,
                author:{
                    firstName:'$users.firstName',
                    lastName:'$users.lastName',
                    image:'$users.image.src'
                },
                review:1,
                rating:1,
                createdAt:1
            }
        }
	])
    
	res.status(200).json(reviews)
}

export { createReview, getReviews }
