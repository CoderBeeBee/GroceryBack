import { createHash, randomBytes } from 'crypto'
import { CustomError } from '../../../utils/customError.ts'
import Subscriptions from '../model/SubscriptionsModel.ts'
import { sendDynamicEmail } from '../../emails/services/sendDynamicEmail.service.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import { createEmailUrl } from '../../../utils/createEmailUrl.ts'
import { createCryptoToken } from '../../../utils/createCryptoToken.ts'

export const resentVerificationService = async (email: string, token: string, locale: string) => {
	if (!email || !token || !locale || typeof token !== 'string')
		throw new CustomError({
			message: 'Invalid email or verification token',
			statusCode: 400,
		})

	const { newToken, newTokenHash, tokenHash, tokenExpiresAt } = await createCryptoToken(token)

	const subscriber = await Subscriptions.findOne({ email, tokenHash })
	if (!subscriber) throw new CustomError({ message: 'Invalid or expired token', statusCode: 404 })

	const previousToken = subscriber.tokenHash

	subscriber.tokenHash = newTokenHash
	subscriber.tokenExpiresAt = tokenExpiresAt
	await subscriber.save()

	const settings = await getSettingsService()
	const params = {
		email: subscriber.email,
		token: newToken,
	}
	const url = await createEmailUrl({ slug: '/subscription/verify', params })
	try {
		await sendDynamicEmail({
			sender: `${settings.contact.email}`,
			recipient: email,
			slug: 'confirm_subscription',
			url: url.toString(),
			locale,
		})
	} catch (error) {
		await Subscriptions.updateOne(
			{
				_id: subscriber._id,
				tokenHash: newTokenHash,
			},
			{
				$set: { tokenHash: previousToken },
				$unset: { tokenExpiresAt: 1 },
			},
		)

		throw error
	}
}
