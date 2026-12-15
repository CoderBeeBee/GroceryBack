import { sendDynamicEmailType } from '../types/sendDynamicEmail.types.ts'
import { render } from '@react-email/render'
import { EMAIL_TEMPLATES_CONFIG } from '../../../config/emailTemplatesConfig/emailTemplates.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import Mustache from 'mustache'
import { EmailTemplatesContentTypes } from '../types/emailTemplatesContent.types.ts'
import EmailTemplate from '../models/EmailTemplate.model.ts'
import React from 'react'
import { TEMPLATES_MAP } from '../data/templates_map.ts'
import { getSenderAddressService } from './getSenderAddress.service.ts'
import { getBrevoClient } from '../../../config/brevoConfig.ts'



const sendDynamicEmail = async ({ sender, recipient, replyTo, slug, url, locale, rawCode }: sendDynamicEmailType) => {
	const settings = await getSettingsService()
	const senderAddress = await getSenderAddressService(sender)

	// const templateDoc = await EmailTemplate.findOne({slug,locale})
	const templateDoc = EMAIL_TEMPLATES_CONFIG[slug]
	const footer = EMAIL_TEMPLATES_CONFIG['footer'].defaults[locale].content

	const Template = TEMPLATES_MAP[slug]
	const subject = templateDoc.defaults[locale].subject
	// const subject = templateDoc.subject
	const variables = {
		brandName: settings.name,
		senderName:senderAddress.name[locale],
		userEmail: recipient,
		code: rawCode,
		expireAt: '15min',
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
		sender: { email: `${senderAddress.email}`, name: `${settings.name}` },
		to: [{ email: recipient }],
		...(replyTo && {
			replyTo: { email: senderAddress.email },
		}),
		subject: `${renderedSubject}`,
		htmlContent,
	})

	return res
}

export { sendDynamicEmail }
