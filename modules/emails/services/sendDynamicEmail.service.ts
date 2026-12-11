import { BrevoClient } from '@getbrevo/brevo'
import { sendDynamicEmailType } from '../types/sendDynamicEmail.types.ts'
import { render } from '@react-email/render'
import { EMAIL_TEMPLATES_CONFIG } from '../../../config/emailTemplatesConfig/emailTemplates.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import Mustache from 'mustache'
import { EmailTemplatesContentTypes } from '../types/emailTemplatesContent.types.ts'
import EmailTemplate from '../models/EmailTemplate.model.ts'
import React from 'react'
import { TEMPLATES_MAP } from '../data/templates_map.ts'
import EmailAdressess from '../models/EmailAdressess.model.ts'




let brevoClient: BrevoClient | null = null
const getBrevoClient = () => {
	if (!brevoClient) {
		const apiKey = process.env.BREVO_API_KEY
		if (!apiKey) {
			throw new Error('The BREVO_API_KEY environment variable is missing!')
		}
		brevoClient = new BrevoClient({ apiKey })
	}
	return brevoClient
}

const sendDynamicEmail = async ({ sender, recipient, replyTo, slug, url, locale,rawCode }: sendDynamicEmailType) => {
	const settings = await getSettingsService()
	const emailAdressees = await EmailAdressess.find({}) 
	// const templateDoc = await EmailTemplate.findOne({slug,locale})
	const templateDoc = EMAIL_TEMPLATES_CONFIG[slug]
	const footer = EMAIL_TEMPLATES_CONFIG['footer'].defaults[locale].content

	const Template = TEMPLATES_MAP[slug]
	const subject = templateDoc.defaults[locale].subject
	// const subject = templateDoc.subject
	const variables = {
		brandName: settings.name,
		userEmail: recipient,
		code:rawCode,
		expireAt:'15min'
	}

	const renderedSubject = Mustache.render(subject, variables)

	// 3. Podmień zmienne we wszystkich polach obiektu `content`
	const renderedContent = {} as EmailTemplatesContentTypes
	for (const [key, value] of Object.entries(templateDoc.defaults[locale].content)) {
		renderedContent[key] = typeof value === 'string' ? Mustache.render(value, variables) : value
	}

	
	const htmlContent = await render(
		React.createElement(Template, {
			url,
			settings,
			content: renderedContent,
			footer,
		}),
	)

	const brevo = getBrevoClient()
	const res = await brevo.transactionalEmails.sendTransacEmail({
		sender: { email: `${sender}`, name: `${settings.name}` },
		to: [{ email: recipient }],
		...(replyTo && {
			replyTo: { email: replyTo },
		}),
		subject: `${renderedSubject}`,
		htmlContent,
	})

	return res
}

export { sendDynamicEmail }


