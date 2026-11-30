import { Router } from 'express'
import { registrationLimiter, signInLimiter } from '../../../utils/limiter.ts'
import { createUserSchema } from '../schemas/createUserSchema.ts'
import validate from '../../../utils/validate.ts'
import { createUser, signIn, signOut } from '../controllers/userControllers.ts'
import { authenticate } from '../../../middlewares/authMiddleware.ts'
import { signInSchema } from '../schemas/signInSchema.ts'

const router = Router()

router.post('/createUser', registrationLimiter, validate(createUserSchema, 'body', 'validatedBody'), createUser)
router.post('/signIn', signInLimiter, validate(signInSchema, 'body', 'validatedBody'), signIn)
router.post('/signOut', authenticate, signOut)

export default router
