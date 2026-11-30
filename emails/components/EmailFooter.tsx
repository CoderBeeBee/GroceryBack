import { Link, Section, Text } from '@react-email/components'
import { EmailFooterProps } from '../types/baseEmail.types.ts'
import { colors } from './BaseEmail.tsx'
import { emailTheme } from '../data/emailTheme.ts'

const EmailFooter = ({ footer }: { footer: EmailFooterProps }) => {
	const { colors, typography, layout, branding } = emailTheme

	const currentYear = new Date().getFullYear()
	return (
		<Section
			style={{
				padding: '24px 32px',
				backgroundColor: colors.surfaceSecondary,
				color: colors.muted,
				fontSize: '12px',
				lineHeight: '1.5',
			}}>
			<Text style={{ margin: '0 0 8px' }}>
				© {currentYear} <strong>{branding.name}</strong>. All rights reserved.
			</Text>

			{footer?.showSubscriptionNotice && (
				<>
					<Text style={{ margin: '0 0 8px' }}>
						You’re receiving this email because you subscribed to our newsletter.
					</Text>

					{footer.unsubscribeUrl && (
						<Text style={{ margin: '0 0 8px' }}>
							<Link
								href={footer.unsubscribeUrl}
								style={{
									color: colors.muted,
									textDecoration: 'underline',
								}}>
								Unsubscribe from this newsletter
							</Link>
						</Text>
					)}
				</>
			)}

			<Link
				href={`mailto:${branding.replyTo}`}
				style={{
					color: '#999999',
					textDecoration: 'none',
				}}>
				{branding.email}
			</Link>

			<Text style={{ margin: '8px 0 0' }}>This message was sent automatically. Please do not reply.</Text>
		</Section>
	)
}

export default EmailFooter
