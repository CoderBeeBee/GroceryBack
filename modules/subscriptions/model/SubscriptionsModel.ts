import mongoose from 'mongoose'
import { SUPPORTED_LOCALES } from '../../../config/supportedLocales.ts'

const { Schema, model } = mongoose

const subscriptionsSchema = new Schema(
	{
		email: {
			type: String,
			required: true,
			minlength: 6,
			maxlength: 254,
			lowercase: true,
			trim: true,
		},
		locale: {
			type: String,
			required: true,
			enum: SUPPORTED_LOCALES,
			default: 'pl',
			lowercase: true,
			trim: true,
		},
		isVerified: {
			type: Boolean,
			default: false,
		},
		lastSent: {
			type: Date,
			required: false,
			default: null,
		},
		nextSent: {
			type: Date,
			required: false,
			default: null,
		},
		isSending: {
			type: Boolean,
			default: false,
		},
		tokenHash: {
			type: String,
		},
		tokenExpiresAt : {
			type: Date,
		},
	},
	{ timestamps: true, toJSON: { getters: true } },
)


subscriptionsSchema.index({ email: 1 }, { unique: true })
subscriptionsSchema.index(
	{ createdAt: 1 },
	{
		partialFilterExpression: { isVerified: false },
		expireAfterSeconds: 7 * 24 * 60 * 60,
	},
)

const Subscriptions = model('Subscription', subscriptionsSchema)

export default Subscriptions
