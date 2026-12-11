import EmailHeader from '../components/EmailHeader.tsx'
import EmailLayout from '../components/EmailLayout.tsx'
import { TemplatesEmailProps } from '../types/emailLayout.types.ts'

const DealsOfTheWeek = ({ url, content, settings, footer }: TemplatesEmailProps) => {
	return (
		<EmailLayout
			footer={{ showSubscriptionNotice: true, url, ...footer, name: settings.name, contact: settings.contact.email }}
			preview={content.previewText}
			header={
				<EmailHeader
					src={settings.logo}
					title={content.title}
					subtitle={content.headerSubtitle}
					badge={content.headerBadge}
				/>
			}>
			<div>Soon</div>
		</EmailLayout>
	)
}

export default DealsOfTheWeek
