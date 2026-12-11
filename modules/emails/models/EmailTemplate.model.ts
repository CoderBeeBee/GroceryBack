import mongoose, { InferSchemaType } from 'mongoose'

const { Schema, model } = mongoose

const emailTemplateSchema = new Schema({
	slug: { type: String, required: true }, // confirm-subscription
	locale: { type: String, default: 'pl' },
	name: { type: String, required: true }, // Czytelna nazwa dla CMS, np. "Mail powitalny po rejestracji"
	subject: { type: String, required: true },
	content: { type: Schema.Types.Mixed, required: true },
	fieldLabels: { type: Schema.Types.Mixed, default: {} },
	// Metadane dla panelu CMS
	availableVariables: [
		{
			key: { type: String, required: true }, // np. "userName"
			description: { type: String, required: true }, // np. "Imię użytkownika"
			example: { type: String, required: true }, // np. "Jan"
		},
	],
})

export type EmailTemplateType = InferSchemaType<typeof emailTemplateSchema>

const EmailTemplate = model('EmailTemplate', emailTemplateSchema)

export default EmailTemplate