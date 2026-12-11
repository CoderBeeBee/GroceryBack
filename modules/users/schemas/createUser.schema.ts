import { z } from 'zod'
import { SUPPORTED_LOCALES } from '../../../config/supportedLocales.ts'


export const createUserSchema = z.object({
	email: z
		.email()
		.trim()
		.toLowerCase()
		.min(6, { error: 'Email must have at least 6 characters.' })
		.max(254, { error: 'The email is too long. Max 254 characters.' }),
	password: z
		.string()
		.min(8, { error: 'Password must have at least 8 characters.' })
		.max(128, { error: 'The password is too long. Max 128 characters.' })
		.regex(/[A-Z]/, { error: 'The password must contain at least one uppercase letter' })
		.regex(/[0-9]/, { error: 'The password must contain at least one digit' }),
	firstName: z
		.string()
		.trim()
		.min(1, { error: 'First name must have at least 1 character.' })
		.max(100, { error: 'First name is too long. Max 100 characters.' }),
	lastName: z
		.string()
		.trim()
		.min(1, { error: 'Last name must have at least 1 character.' })
		.max(100, { error: 'Last name is too long. Max 100 characters.' }),
	locale: z.enum(SUPPORTED_LOCALES, { error: 'Invalid or unsupported locale' }),
	consents: z.literal(true, {
		error: 'You must accept the terms and conditions and the privacy policy',
	}),
})

export type createUserType = z.infer<typeof createUserSchema>
