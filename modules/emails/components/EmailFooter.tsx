import { Link, Section, Text } from '@react-email/components'
import { EmailFooterProps } from '../types/emailLayout.types.ts'
import { emailTheme } from '../data/emailTheme.ts'


const EmailFooter =  ({ footer }: { footer: EmailFooterProps }) => {
	const { colors, } = emailTheme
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
				© {currentYear} <strong>{footer.name}</strong>.{footer.allRights}
			</Text>

			{footer?.showSubscriptionNotice && (
				<>
					<Text style={{ margin: '0 0 8px' }}>
						{footer.subscriptionNotice}
					</Text>

					{footer.url && (
						<Text style={{ margin: '0 0 8px' }}>
							<Link
								href={footer.url}
								style={{
									color: colors.muted,
									textDecoration: 'underline',
								}}>
								{footer.urlText}
							</Link>
						</Text>
					)}
				</>
			)}

			<Link
				href={`mailto:${footer.contact}`}
				style={{
					color: '#999999',
					textDecoration: 'none',
				}}>
				{footer.contact}
			</Link>

			<Text style={{ margin: '8px 0 0' }}>
				{footer.autoText}
				</Text>
		</Section>
	)
}

export default EmailFooter
