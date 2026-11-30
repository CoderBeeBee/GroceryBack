import { BrevoClient } from '@getbrevo/brevo'
import { sendMailType } from './types/sendMail.types.ts'
import { render } from '@react-email/render'
import emailTheme from './data/emailTheme.ts'
const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY })
const { branding } = emailTheme
const sendEmail = async ({ sender, recipient, replyTo, template, subject }: sendMailType) => {
	const htmlContent = await render(template)

	const res = await brevo.transactionalEmails.sendTransacEmail({
		sender: { email: `${sender}`, name: `${branding.name}` },
		to: [{ email: recipient }],
		...(replyTo && {
			replyTo: { email: replyTo },
		}),
		subject: `${subject} | ${branding.name}`,
		htmlContent,
	})
	console.log('Email Response:', res)
	return res
}

export { sendEmail }
