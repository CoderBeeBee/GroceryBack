import { CustomError } from '../../../utils/customError.ts'
import Subscriptions from '../model/SubscriptionsModel.ts'
import { createCryptoToken } from '../../../utils/createCryptoToken.ts'

export const verifySubscriberService = async (email: string, token: string) => {
	if (!email || !token || typeof token !== 'string')
		throw new CustomError({
			message: 'Invalid email or verification token',
			statusCode: 400,
		})

	const { tokenHash } = await createCryptoToken(token)
    
	const subscriber = await Subscriptions.findOne({
		email,
		tokenHash: String(tokenHash),
		tokenExpiresAt: { $gt: Date.now() },
	})

	if (!subscriber) throw new CustomError({ message: 'Invalid email or expired token', statusCode: 404 })

	if (subscriber.isVerified) {
		subscriber.tokenExpiresAt = undefined

		await subscriber.save()

		throw new CustomError({ message: 'Subscription already verified', statusCode: 409, isVerified: true })
	}

	;((subscriber.isVerified = true), (subscriber.tokenExpiresAt = undefined))
	subscriber.nextSent = new Date()

	await subscriber.save()
}
