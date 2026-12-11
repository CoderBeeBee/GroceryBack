import rateLimit from 'express-rate-limit'

export const handleLimiter =  (minutes: number, maxRequests: number) => {
	const limiter = rateLimit({
		windowMs: minutes * 60 * 1000,
		limit: maxRequests,
		message: { message: 'TOO_MANY_ATTEMPTS' },
	})

	return limiter
}

