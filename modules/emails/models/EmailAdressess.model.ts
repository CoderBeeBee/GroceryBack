import mongoose, { InferSchemaType } from 'mongoose'

const { Schema, model } = mongoose

const emailAdressessSchema = new Schema(
	{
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
	},
	{
		timestamps: true,
		toJSON: { getters: true },
	},
)

export type EmailAdressessType = InferSchemaType<typeof emailAdressessSchema>

const EmailAdressess = model('emailsettings', emailAdressessSchema)

export default EmailAdressess
