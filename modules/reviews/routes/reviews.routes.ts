import { Router } from 'express'
import { authenticate } from '../../../middlewares/authMiddleware.ts'
import validate from '../../../utils/validate.ts'
import { reviewSchema } from '../schemas/createReviewSchema.ts'
import { handleLimiter } from '../../../utils/limiter.ts'
import { createReview } from '../controllers/createReviews.controller.ts'
import { getReviews } from '../controllers/getReviews.controller.ts'


const router = Router()

router.post(
	'/create-review',
	authenticate,
	handleLimiter(15,10),
	validate(reviewSchema, 'body', 'validatedBody'),
	createReview,
)
router.get('/get-reviews', getReviews)

export default router
