import {
	Html,
	Head,
	Body,
	Container,
	Section,
	Heading,
	Text,
	Link,
	Row,
	Column,
	Hr,
	Preview,
} from '@react-email/components'
import React from 'react'
import { EmailLayoutProps } from '../types/emailLayout.types.ts'
import { socialLinks } from '../data/socialLinks.tsx'
import EmailFooter from './EmailFooter.tsx'

import emailTheme from '../data/emailTheme.ts'

const EmailLayout = ({ children, header, footer, preview = 'Message from our community' }: EmailLayoutProps) => {
	const { colors } = emailTheme

	return (
		<Html lang="pl">
			<Head />
			<Preview>{preview}</Preview>

			<Body
				style={{
					margin: 0,
					padding: 0,
					width: '100%',
					backgroundColor: colors.background,
					fontFamily: 'Arial, Helvetica, sans-serif',
				}}>
				
				<Container
					style={{
						maxWidth: '600px',
						width: '100%',
						margin: '40px auto',
						backgroundColor: colors.white,
						borderRadius: '8px',
						overflow: 'hidden',
					}}>
					{/* Header */}
					{header}

					{/* Dynamic content */}
					<Section
						style={{
							padding: '32px',
							color: colors.text,
							fontSize: '15px',
							lineHeight: '1.6',
						}}>
						{children}
					</Section>

					{/* Social links */}
					{socialLinks.length > 0 && (
						<Section
							style={{
								padding: '0 32px 24px',
							}}>
							<Hr
								style={{
									borderColor: colors.border,
									marginBottom: '20px',
								}}
							/>

							<Row>
								{socialLinks.map(social => (
									<Column key={social.name} style={{ paddingRight: '16px' }}>
										<Link
											href={social.url}
											style={{
												color: colors.primary,
												fontSize: '13px',
												textDecoration: 'none',
											}}>
											{social.svg}
										</Link>
									</Column>
								))}
							</Row>
						</Section>
					)}

					{/* Footer */}
					<EmailFooter footer={footer} />
				</Container>
				
			</Body>
		</Html>
	)
}

export default EmailLayout
