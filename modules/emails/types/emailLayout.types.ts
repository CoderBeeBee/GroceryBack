import type { ReactNode } from 'react'
import { SettingsType } from '../../settings/model/Settings.model.ts'
import { EmailTemplatesContentTypes } from './emailTemplatesContent.types.ts'

export interface EmailFooterProps {
	url?: string
	showSubscriptionNotice?: boolean
	allRights: string
	subscriptionNotice: string
	urlText: string
	autoText: string
	name:string
	contact:string
}

export interface EmailLayoutProps {
	children: ReactNode
	header: ReactNode
	preview?: string
	footer?: EmailFooterProps
}

export type TemplatesEmailProps = {
	url: string
	settings: SettingsType
	content: EmailTemplatesContentTypes
	footer: Omit<EmailFooterProps, 'url' | 'showSubscriptionNotice'>
}
