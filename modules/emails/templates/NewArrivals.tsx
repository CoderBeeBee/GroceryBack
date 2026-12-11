import EmailLayout from '../components/EmailLayout.tsx'
import EmailHeader from '../components/EmailHeader.tsx'
import { NewsletterEmailType } from '../types/newsletter.types.ts'

const NewArrivals = ({ url }: NewsletterEmailType) => {
	return (
		<EmailLayout
			footer={{ showSubscriptionNotice: true, url }}
			preview="New Arrivals | CoderBee"
			header={<EmailHeader title="CoderBee" subtitle="Discover our latest products." badge="NEW ARRIVALS" />}>
			<div>Soon</div>
		</EmailLayout>
	)
}

export default NewArrivals
