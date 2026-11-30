import rateLimit from 'express-rate-limit'

const verifyLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 5,
	message: { message: 'Too many attempts' },
})
const registrationLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 5,
	message: { message: 'Too many attempts' },
})
const signInLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 5,
	message: { message: 'Too many attempts' },
})
const changePasswordLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 5,
	message: { message: 'Too many attempts' },
})
const contactFormLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 10,
	message: { message: 'Too many attempts' },
})

const saveSubscriberLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 3,
	message: { message: 'Too many attempts' },
})
const verifySubscriptionLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 3,
	message: { message: 'Too many attempts', status:429 },
})
const resentSubscriptionLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 3,
	message: { message: 'Too many attempts' },
})
const reviewsLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 10,
	message: { message: 'Too many attempts' },
})
export {
	verifyLimiter,
	signInLimiter,
	registrationLimiter,
	contactFormLimiter,
	saveSubscriberLimiter,
	changePasswordLimiter,
	reviewsLimiter,
	verifySubscriptionLimiter,
	resentSubscriptionLimiter,
}
