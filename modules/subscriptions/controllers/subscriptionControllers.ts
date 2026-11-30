import type { Request, Response } from 'express'
import Subscriptions from '../model/SubscriptionsModel.ts'
import { CustomError } from '../../../utils/customError.ts'
import { createHash, randomBytes } from 'crypto'
import { sendEmail } from '../../../emails/emailService.ts'
import { ConfirmSubscription } from '../../../emails/templates/ConfirmSubscription.tsx'
import emailTheme from '../../../emails/data/emailTheme.ts'

const { branding } = emailTheme

const saveSubscriber = async (req: Request, res: Response) => {
	const { email } = req.body

	if (!email || typeof email !== 'string') throw new CustomError({ message: 'Email not found', statusCode: 400 })

	const existingSubscriber = await Subscriptions.findOne({ email })

	if (existingSubscriber && existingSubscriber.isVerified)
		throw new CustomError({ message: 'Subscription is active', statusCode: 409 })

	const verificationToken = randomBytes(32).toString('hex')
	const tokenHash = createHash('sha256').update(verificationToken).digest('hex')
	const verificationExpires = Date.now() + 1000 * 60 * 60 * 24

	try {
		await Subscriptions.findOneAndUpdate(
			{ email },
			{
				email,
				verificationToken: tokenHash,
				verificationExpires,
			},
			{
				upsert: true,
				returnDocument: 'after',
			},
		)

		const url = new URL('/subscription/verify', process.env.SITE_URL)
		url.searchParams.set('email', email)
		url.searchParams.set('token', verificationToken)

		await sendEmail({
			sender: `${branding.email}`,
			recipient: email,
			subject: `Verify Subscription`,
			template: ConfirmSubscription({
				url: url.toString(),
			}),
		})
	} catch (error) {
		await Subscriptions.findOneAndDelete({ email })

		throw error
	}

	return res.status(201).json({ message: 'Success' })
}

const verifySubscriber = async (req: Request, res: Response) => {
	const { email, token } = req.body

	if (!email || !token || typeof token !== 'string')
		throw new CustomError({
			message: 'Invalid email or verification token',
			statusCode: 400,
		})

	const tokenHash = createHash('sha256').update(String(token)).digest('hex')

	const subscriber = await Subscriptions.findOne({
		email,
		verificationToken: String(tokenHash),
		verificationExpires: { $gt: Date.now() },
	})

	if (!subscriber) throw new CustomError({ message: 'Invalid email or expired token', statusCode: 404 })

	if (subscriber.isVerified) {
		subscriber.verificationExpires = undefined

		await subscriber.save()

		throw new CustomError({ message: 'Subscription already verified', statusCode: 409, isVerified: true })
	}

	;((subscriber.isVerified = true), (subscriber.verificationExpires = undefined))
	subscriber.nextSent = new Date()

	await subscriber.save()

	return res.status(200).json({ message: 'Subscription verified', isVerified: true })
}

const resentVerificationEmail = async (req: Request, res: Response) => {
	const { email, token } = req.body

	if (!email || !token || typeof token !== 'string')
		throw new CustomError({
			message: 'Invalid email or verification token',
			statusCode: 400,
		})
	const tokenHash = createHash('sha256').update(String(token)).digest('hex')

	const subscriber = await Subscriptions.findOne({ email, verificationToken: tokenHash })
	if (!subscriber) throw new CustomError({ message: 'Invalid or expired token', statusCode: 404 })

	const previousToken = subscriber.verificationToken

	const verificationToken = randomBytes(32).toString('hex')
	const newTokenHash = createHash('sha256').update(String(verificationToken)).digest('hex')

	subscriber.verificationToken = newTokenHash
	subscriber.verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000)

	try {
		await subscriber.save()

		const url = new URL('/subscription/verify', process.env.SITE_URL)

		url.searchParams.set('email', subscriber.email)
		url.searchParams.set('token', verificationToken)

		await sendEmail({
			sender: branding.email,
			recipient: subscriber.email,
			subject: 'Verify Subscription',
			template: ConfirmSubscription({
				url: url.toString(),
			}),
		})
	} catch (error) {
		await Subscriptions.updateOne(
			{
				_id: subscriber._id,
				verificationToken: newTokenHash,
			},
			{
				$set: { verificationToken: previousToken },
				$unset: { verificationExpires: 1 },
			},
		)

		throw error
	}

	return res.status(200).json({ message: 'The Activation Link has been resent' })
}

const removeSubscriber = async (req: Request, res: Response) => {
	const { email, token } = req.body
	console.log(email);
	if (!token || typeof token !== 'string') {
		throw new CustomError({
			message: 'Invalid verification token',
			statusCode: 400,
		})
	}
	const tokenHash = createHash('sha256').update(String(token)).digest('hex')

	const subscriber = await Subscriptions.findOneAndDelete({ email, verificationToken: tokenHash })
	
	if (!subscriber) throw new CustomError({ message: 'Subscriber do not exists', statusCode: 404 })

	return res.status(200).json({
		message: 'Subscriber successfully deleted',
	})
}

export { saveSubscriber, verifySubscriber, removeSubscriber, resentVerificationEmail }
