import Review from '../model/ReviewModel.ts'

export const getReviewsService = async () => {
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
			$sort: { createdAt: 1 },
		},
		{
			$limit: 20,
		},
		{
			$project: {
				_id: 1,
				author: {
					firstName: '$users.firstName',
					lastName: '$users.lastName',
					image: '$users.image.src',
				},
				review: 1,
				rating: 1,
				createdAt: 1,
			},
		},
	])

	return reviews
}
