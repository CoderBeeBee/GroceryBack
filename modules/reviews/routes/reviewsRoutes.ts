import { Router } from 'express'
import { createReview, getReviews } from '../controllers/reviewsControllers.ts'
import { authenticate } from '../../../middlewares/authMiddleware.ts'
import validate from '../../../utils/validate.ts'
import { reviewSchema } from '../schemas/createReviewSchema.ts'
import { reviewsLimiter } from '../../../utils/limiter.ts'

const router = Router()

router.post(
	'/create-review',
	authenticate,
	reviewsLimiter,
	validate(reviewSchema, 'body', 'validatedBody'),
	createReview,
)
router.get('/get-reviews', getReviews)

export default router
