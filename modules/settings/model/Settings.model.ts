import mongoose, { InferSchemaType } from 'mongoose'

const { Schema, model } = mongoose
const settingsSchema = new Schema(
	{
		name: {
			type: String,
			trim: true,

			maxlength: 200,
			default: '',
		},
		description: {
			en: {
				type: String,
				trim: true,

				maxlength: 1000,
				default: '',
			},
			pl: {
				type: String,
				trim: true,

				maxlength: 1000,
				default: '',
			},
			de: {
				type: String,
				trim: true,

				maxlength: 1000,
				default: '',
			},
		},
		logo: {
			type: String,
			trim: true,
			maxlength: 2048,
			default: '',
		},

		contact: {
			email: {
				type: String,
				lowercase: true,
				trim: true,

				maxlength: 254,
				default: '',
				match: [/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Nieprawidłowy adres email'],
			},
			phone: {
				type: String,
				trim: true,

				maxlength: 32,
				default: '',
			},
		},

		company: {
			name: {
				type: String,
				trim: true,

				maxlength: 200,
				default: '',
			},
			nip: {
				type: String,
				trim: true,

				maxlength: 200,
				default: '',
			},
			regon: {
				type: String,
				trim: true,

				maxlength: 200,
				default: '',
			},
			country: {
				type: String,
				trim: true,

				maxlength: 200,
				default: 'Poland',
			},
			city: {
				type: String,
				default: '',
				trim: true,

				maxlength: 100,
			},
			street: {
				type: String,
				trim: true,

				maxlength: 200,
				default: '',
			},
			buildingNumber: {
				type: String,

				trim: true,

				maxLength: 20,
			},
			postalCode: {
				type: String,
				default: '',
				trim: true,

				maxlength: 20,
			},
		},

		socialMedia: {
			facebook: {
				type: String,
				trim: true,

				maxlength: 2048,
				default: '',
			},
			instagram: {
				type: String,
				trim: true,

				maxlength: 2048,
				default: '',
			},
			tiktok: {
				type: String,
				trim: true,

				maxlength: 2048,
				default: '',
			},
			youtube: {
				type: String,
				trim: true,

				maxlength: 2048,
				default: '',
			},
		},
	},
	{
		timestamps: true,
		toJSON: { getters: true },
	},
)

export type SettingsType = InferSchemaType<typeof settingsSchema>

const Settings = model('Settings', settingsSchema)

export default Settings
