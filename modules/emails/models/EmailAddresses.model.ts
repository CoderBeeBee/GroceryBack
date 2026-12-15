import mongoose, { InferSchemaType } from 'mongoose'
import { SENDER_KEYS } from '../data/defaultEmailAddresses.ts'

const { Schema, model } = mongoose

const emailAddressesSchema = new Schema(
	{
		key: {
			type: String,
			required: true,
			trim: true,
			maxlength: 200,
			enum: [...SENDER_KEYS],
		},
		name: {
			en: {
				type: String,
				required: true,
				trim: true,
				maxlength: 200,
				default: '',
			},
			pl: {
				type: String,
				required: true,
				trim: true,
				maxlength: 200,
				default: '',
			},
			de: {
				type: String,
				required: true,
				trim: true,
				maxlength: 200,
				default: '',
			},
		},
		email: {
			type: String,
			required: true,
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

export type EmailAddressesType = InferSchemaType<typeof emailAddressesSchema>

const EmailAddresses = model('Emailaddresses', emailAddressesSchema)

export default EmailAddresses
