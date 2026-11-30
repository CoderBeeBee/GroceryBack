import { Column, Heading, Link, Row, Section, Text } from '@react-email/components'
import React from 'react'
import emailTheme from '../data/emailTheme.ts'

interface EmailHeaderProps {
	title?: string
	subtitle?: string
	logoUrl?: string
	badge?: string
}
const EmailHeader = ({
	title = 'CoderBee',
	subtitle = 'Deals, inspiration & fresh finds.',
	logoUrl,
	badge = 'WEEKLY BUZZ',
}: EmailHeaderProps) => {

    const {colors} = emailTheme
	const SITE_URL = process.env.SITE_URL
	return (
		<Section
			style={{
				padding: '24px 32px',
				backgroundColor: colors.primary,
			}}>
			<Row>
				<Column>
					{logoUrl ? (
						<Link href={SITE_URL || '#'} style={{ textDecoration: 'none' }}>
							<img
								src={logoUrl}
								alt="CoderBee"
								width="140"
								style={{
									display: 'block',
									border: 0,
									outline: 'none',
								}}
							/>
						</Link>
					) : (
						<Heading
							as="h1"
							style={{
								margin: 0,
								color: colors.white,
								fontSize: '24px',
								lineHeight: '32px',
								fontWeight: 'bold',
								letterSpacing: '-0.5px',
							}}>
							🐝 {title}
						</Heading>
					)}
				</Column>

				{badge && (
					<Column align="right">
						<Text
							style={{
								display: 'inline-block',
								margin: 0,
								padding: '6px 10px',
								border: '1px solid #75a66d',
								borderRadius: '20px',
								color: colors.white,
								fontSize: '10px',
								lineHeight: '14px',
								fontWeight: 'bold',
								letterSpacing: '1px',
								whiteSpace: 'nowrap',
							}}>
							{badge}
						</Text>
					</Column>
				)}
			</Row>

			{/* Subtitle */}
			{subtitle && (
				<Text
					style={{
						margin: '8px 0 0',
						color: colors.primaryLight,
						fontSize: '13px',
						lineHeight: '20px',
					}}>
					{subtitle}
				</Text>
			)}
		</Section>
	)
}

export default EmailHeader
