import { sendDynamicEmail } from '../../emails/services/sendDynamicEmail.service.ts'
import Subscriptions from '../model/SubscriptionsModel.ts'
import { CustomError } from '../../../utils/customError.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import { createEmailUrl } from '../../../utils/createEmailUrl.ts'
import { createCryptoToken } from '../../../utils/createCryptoToken.ts'
import { createSubscriptionSchemaType } from '../schemas/createSubscription.schema.ts'

export const createSubscriberService = async ({ email, locale }: createSubscriptionSchemaType) => {
	const settings = await getSettingsService()

	if (!email || typeof email !== 'string') throw new CustomError({ message: 'Email not found', statusCode: 400 })

	if (!locale) {
		throw new CustomError({ message: 'Invalid or unsupported locale', statusCode: 400 })
	}

	const existingSubscriber = await Subscriptions.findOne({ email })

	if (existingSubscriber && existingSubscriber.isVerified)
		throw new CustomError({ message: 'Subscription is active', statusCode: 409 })

	const { newToken, tokenHash, tokenExpiresAt } = await createCryptoToken()

	try {
		await Subscriptions.create({
			email,
			locale,
			tokenHash,
			tokenExpiresAt,
		})

		const params = { email, token: newToken }

		const url = await createEmailUrl({ slug: '/subscription/verify', params })

		await sendDynamicEmail({
			sender: `${settings.contact.email}`,
			recipient: email,
			slug: 'confirm_subscription',
			url,
			locale,
		})
	} catch (error) {
		if(error) await Subscriptions.findOneAndDelete({ email })

		throw error
	}
}
