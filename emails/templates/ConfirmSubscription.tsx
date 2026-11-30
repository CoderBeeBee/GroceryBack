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
import BaseEmail from '../components/BaseEmail.tsx'
import EmailHeader from '../components/EmailHeader.tsx'
import emailTheme from '../data/emailTheme.ts'

interface SubscribeEmailProps {
	url: string
}
const ConfirmSubscription = ({ url }: SubscribeEmailProps) => {
	const { colors, typography, branding } = emailTheme
	return (
		<BaseEmail
			preview="One more step! Confirm your CoderBee newsletter subscription 🐝"
			header={<EmailHeader title="CoderBee" subtitle="One more step to go!" badge="CONFIRM EMAIL" />}>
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
					Confirm your subscription! ✉️
				</Heading>
				<Text
					style={{
						margin: '0 0 12px',
						color: colors.text,
						fontSize: typography.sizes.base,
						lineHeight: typography.lineHeights.relaxed,
					}}>
					Hey there!
				</Text>

				<Text
					style={{
						margin: 0,
						color: colors.text,
						fontSize: typography.sizes.base,
						lineHeight: typography.lineHeights.relaxed,
					}}>
					Thanks for your interest in CoderBee! You're just one step away from joining our community.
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
						Please confirm your email address by clicking the button below. Once confirmed, you'll start receiving our
						latest deals, product updates and exclusive offers.
					</Text>
				</Section>
				<Section style={{ margin: '24px 0' }}>
					<Button
						href={url}
						style={{
							backgroundColor: colors.primary,
							color: '#ffffff',
							padding: '12px 20px',
							textDecoration: 'none',
							borderRadius: '6px',
							display: 'inline-block',
							fontWeight: 'bold',
							fontSize: '14px',
						}}>
						Confirm my email
					</Button>

					<Text
						style={{
							margin: '16px 0 0',
							color: colors.muted,
							fontSize: typography.sizes.sm,
							lineHeight: '1.5',
						}}>
						This confirmation link expires in 24H.
					</Text>
				</Section>

				<Text>Best regards.</Text>
				<Text>Team {branding.name}</Text>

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
						Didn't request this subscription? No worries! Simply ignore this email. Your email address won't be
						subscribed.
					</Text>
				</Section>
			</Section>
		</BaseEmail>
	)
}

export { ConfirmSubscription }
