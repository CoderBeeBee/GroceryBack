import mongoose from 'mongoose'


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
		verificationToken: {
			type: String,
		},
		verificationExpires: {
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
