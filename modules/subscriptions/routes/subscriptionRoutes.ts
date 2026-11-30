import { Router } from 'express'
import { removeSubscriber, resentVerificationEmail, saveSubscriber, verifySubscriber } from '../controllers/subscriptionControllers.ts'
import { resentSubscriptionLimiter, saveSubscriberLimiter, verifySubscriptionLimiter } from '../../../utils/limiter.ts'

const router = Router()

router.post('/save-subscriber', saveSubscriberLimiter, saveSubscriber)
router.post('/verify-subscription', verifySubscriptionLimiter, verifySubscriber)
router.post('/resent-email', resentSubscriptionLimiter, resentVerificationEmail)
router.delete('/unsubscribe',removeSubscriber)

export default router
