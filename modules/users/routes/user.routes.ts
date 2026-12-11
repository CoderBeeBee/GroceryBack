import { Router } from 'express'
import { handleLimiter} from '../../../utils/limiter.ts'
import { createUserSchema } from '../schemas/createUser.schema.ts'
import validate from '../../../utils/validate.ts'
import { authenticate } from '../../../middlewares/authMiddleware.ts'
import { signInSchema } from '../schemas/signIn.schema.ts'
import { signIn, signOut } from '../controllers/auth.controller.ts'
import { createUser } from '../controllers/create.controller.ts'
import { verifyRegistration } from '../controllers/verify.controller.ts'
import { resendCode } from '../controllers/resendCode.controller.ts'

const router = Router()

router.post('/createUser', handleLimiter(15,5), validate(createUserSchema, 'body', 'validatedBody'), createUser)
router.post('/verify-account',handleLimiter(15,5), verifyRegistration)
router.post('/resend-code', handleLimiter(15,5),resendCode)
router.post('/signIn', handleLimiter(15,5), validate(signInSchema, 'body', 'validatedBody'), signIn)
router.post('/signOut', authenticate, signOut)

export default router
