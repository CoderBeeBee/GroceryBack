import type { ReactNode } from 'react'

export interface EmailFooterProps {
	unsubscribeUrl?: string
	showSubscriptionNotice?: boolean
}

export interface BaseEmailProps {
	
	children: ReactNode
	header: ReactNode
	preview?: string
	footer?: EmailFooterProps
}
