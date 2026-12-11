import {
	Html,
	Head,
	Body,
	Container,
	Section,
	Row,
	Column,
	Heading,
	Text,
	Button,
	Link,
	Hr,
	Preview,
} from '@react-email/components'
import React from 'react'
import EmailHeader from '../components/EmailHeader.tsx'
import emailTheme from '../data/emailTheme.ts'
import EmailLayout from '../components/EmailLayout.tsx'
import { TemplatesEmailProps } from '../types/emailLayout.types.ts'

const ConfirmRegistration = ({ content, settings, footer }: TemplatesEmailProps) => {
	const { colors, typography } = emailTheme
	return (
		<EmailLayout
			footer={{ ...footer, name: settings.name, contact: settings.contact.email }}
			preview={content.previewText}
			header={
				<EmailHeader
					src={settings.logo}
					title={content.title}
					subtitle={content.headerSubtitle}
					badge={content.headerBadge}
				/>
			}>
			{/* Content */}
			<Section
				style={{
					padding: '32px 24px',
					color: '#374151',
					fontSize: '15px',
					lineHeight: '1.6',
				}}>
				<Heading
					as="h2"
					style={{
						margin: '0 0 16px',
						color: colors.primary,
						fontSize: '26px',
						lineHeight: '1.3',
					}}>
					{content.heading}
				</Heading>
				<Text
					style={{
						margin: '0 0 12px',
						color: colors.text,
						fontSize: typography.sizes.base,
						lineHeight: typography.lineHeights.relaxed,
					}}>
					{content.greeting}
				</Text>

				<Text
					style={{
						margin: 0,
						color: colors.text,
						fontSize: typography.sizes.base,
						lineHeight: typography.lineHeights.relaxed,
					}}>
					{content.introText}
				</Text>
				{/* Confirmation explanation */}
				<Section style={{ marginBottom: '28px' }}>
					<Text
						style={{
							margin: 0,
							color: colors.text,
							fontSize: typography.sizes.base,
							lineHeight: typography.lineHeights.relaxed,
						}}>
						{content.body}
					</Text>
				</Section>
				<Section style={{ margin: '24px auto', textAlign: 'center' }}>
					<Text
						style={{
							backgroundColor: colors.primary,
							color: '#ffffff',
							padding: '12px 24px',
							textDecoration: 'none',
							borderRadius: '8px',
							display: 'inline-block',
							fontWeight: 'bold',
							fontSize: '20px',
							letterSpacing: '4px',
							margin: '0 auto',
						}}>
						{content.code}
					</Text>

					<Text
						style={{
							margin: '16px 0 0',
							color: colors.muted,
							fontSize: typography.sizes.sm,
							lineHeight: '1.5',
						}}>
						{content.expiryNotice}
					</Text>
				</Section>

				<Text>{content.signOff}</Text>
				<Text>{content.teamText}</Text>

				<Section
					style={{
						padding: '16px',
						backgroundColor: colors.surfaceSecondary,
						borderRadius: '8px',
					}}>
					<Text
						style={{
							margin: 0,
							color: colors.textSecondary,
							fontSize: '13px',
							lineHeight: '1.6',
						}}>
						{content.disclaimerText}
					</Text>
				</Section>
			</Section>
		</EmailLayout>
	)
}

export default ConfirmRegistration
