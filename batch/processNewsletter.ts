import pLimit from 'p-limit'

import { sendEmail } from '../emails/emailService.ts'
import DealsOfTheWeek from '../emails/templates/DealsOfTheWeek.tsx'
import emailTheme from '../emails/data/emailTheme.ts'
import Subscriptions from '../modules/subscriptions/model/SubscriptionsModel.ts'
import { createHash } from 'crypto'
const { branding } = emailTheme
const BATCH_SIZE = 500
const THROTTLE_MS = 100

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const processNewsletter = async () => {
	const now = new Date()

	const subscribers = await Subscriptions.find({
		isVerified: true,
		$or: [{ nextSent: { $lte: now } }, { nextSent: null }],
		isSending: false,
	})
		.sort({ nextSent: 1 })
		.limit(BATCH_SIZE)

	if (!subscribers.length) return

	const ids = subscribers.map(s => s._id)

	await Subscriptions.updateMany({ _id: { $in: ids } }, { $set: { isSending: true } })

	const limit = pLimit(20)

	const sendPromises = subscribers.map(sub =>
		limit(async () => {
			const unsubscribeUrl = new URL('/subscription/unsubscribe', process.env.SITE_URL)

			unsubscribeUrl.searchParams.set('email', sub.email)
			unsubscribeUrl.searchParams.set('token', sub.verificationToken)

			try {
				await sendEmail({
					sender: `${branding.emailNewsletter}`,
					recipient: sub.email,
					subject: `Weekly Newsletter`,
					template: DealsOfTheWeek({ unsubscribeUrl: unsubscribeUrl.toString() }),
				})

				await sleep(THROTTLE_MS)

				return {
					id: sub._id,
					success: true,
				}
			} catch (err) {
				console.error(`Error: ${sub.email}`, err)

				// Błąd
				return {
					id: sub._id,
					success: false,
				}
			}
		}),
	)

	const results = await Promise.all(sendPromises)

	const successfullIds = results.filter(result => result.success).map(result => result.id)
	const failedIds = results.filter(result => !result.success).map(result => result.id)

	const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

	if (successfullIds.length) {
		await Subscriptions.updateMany(
			{ _id: { $in: successfullIds } },
			{
				$set: {
					lastSent: now,
					nextSent: nextWeek,
					isSending: false,
				},
			},
		)
	}

	if (failedIds.length) {
		await Subscriptions.updateMany(
			{ _id: { $in: failedIds } },
			{
				$set: {
					isSending: false,
				},
			},
		)
	}

	console.log(`Newsletter send to ${successfullIds.length} / ${subscribers.length} subscribers`)
}

export default processNewsletter
