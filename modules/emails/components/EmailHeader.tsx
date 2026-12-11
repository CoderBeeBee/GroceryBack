import { Column, Heading, Link, Row, Section, Text } from '@react-email/components'
import React from 'react'
import emailTheme from '../data/emailTheme.ts'

interface EmailHeaderProps {
	title?: string
	subtitle?: string
	src?: string
	badge?: string
}
const EmailHeader = ({
	title = 'CoderBee',
	subtitle = 'CoderBee Development',
	src,
	badge = 'WEEKLY BUZZ',
}: EmailHeaderProps) => {
	const { colors } = emailTheme
	const SITE_URL = process.env.SITE_URL
	return (
		<Section
			style={{
				padding: '24px 32px',
				backgroundColor: colors.primary,
			}}>
			<Row>
				{/* Kolumna 1: Logo */}
				<Column style={{ width: '48px', paddingRight: '12px', verticalAlign: 'middle' }}>
					<Link href={SITE_URL || '#'} style={{ textDecoration: 'none', height:'100%' }}>
						<img
							src={src}
							alt="CoderBee"
							width="40"
							height="40"
							style={{
								display: 'block',
								border: 0,
								outline: 'none',
								borderRadius: '12px'
							}}
						/>
					</Link>
				</Column>

				{/* Kolumna 2: Tytuł obok logo */}
				<Column style={{ verticalAlign: 'middle' }}>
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
						{title}
					</Heading>
				</Column>

				{/* Kolumna 3: Badge po prawej stronie */}
				{badge && (
					<Column align="right" style={{ verticalAlign: 'middle' }}>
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
