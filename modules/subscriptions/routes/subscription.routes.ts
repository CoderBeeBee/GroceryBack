import { Router } from 'express'
import { createSubscriber } from '../controllers/create.controller.ts'
import { verifySubscriber } from '../controllers/verify.controller.ts'
import { resentVerificationEmail } from '../controllers/resent.controller.ts'
import { removeSubscriber } from '../controllers/remove.controller.ts'
import validate from '../../../utils/validate.ts'
import { createSubscriptionSchema } from '../schemas/createSubscription.schema.ts'
import { handleLimiter } from '../../../utils/limiter.ts'

const router = Router()

router.post('/create-subscriber', handleLimiter(15,3),validate(createSubscriptionSchema,'body','validatedBody') ,createSubscriber)
router.post('/verify-subscription', handleLimiter(15,3), verifySubscriber)
router.post('/resent-email', handleLimiter(15,3), resentVerificationEmail)
router.delete('/unsubscribe',removeSubscriber)

export default router
