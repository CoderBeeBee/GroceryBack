import mongoose, { InferSchemaType } from 'mongoose'

const { Schema, model } = mongoose

const emailSettingsTemplate = {
	key: {
		type: String,
		trim: true,
		maxlength: 200,
		default: '',
	},
	name: {
		en: {
			type: String,
			trim: true,
			maxlength: 200,
			default: '',
		},
		pl: {
			type: String,
			trim: true,
			maxlength: 200,
			default: '',
		},
		de: {
			type: String,
			trim: true,
			maxlength: 200,
			default: '',
		},
	},
	email: {
		type: String,
		lowercase: true,
		trim: true,

		maxlength: 254,
		default: '',
		match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Nieprawidłowy adres email'],
	},
}

const emailSettingsSchema = new Schema(
	{
		no_reply: emailSettingsTemplate,
		support:emailSettingsTemplate,
		orders: emailSettingsTemplate,
		returns: emailSettingsTemplate,
		contact: emailSettingsTemplate,
		newsletter: emailSettingsTemplate,
		privacy: emailSettingsTemplate,
		payments: emailSettingsTemplate,
		shipping: emailSettingsTemplate,
		security: emailSettingsTemplate,
		sales: emailSettingsTemplate,
		partners: emailSettingsTemplate,
		admin: emailSettingsTemplate,
	},
	{
		timestamps: true,
		toJSON: { getters: true },
	},
)

export type EmailSettingsType = InferSchemaType<typeof emailSettingsSchema>

const EmailSettings = model('emailsettings', emailSettingsSchema)

export default EmailSettings
