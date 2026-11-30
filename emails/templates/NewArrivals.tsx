import BaseEmail from '../components/BaseEmail.tsx'
import EmailHeader from '../components/EmailHeader.tsx'
import { NewsletterEmailType } from '../types/newsletter.types.ts'

const NewArrivals = ({ unsubscribeUrl }: NewsletterEmailType) => {
	return (
		<BaseEmail
			footer={{ showSubscriptionNotice: true, unsubscribeUrl }}
			preview="New Arrivals | CoderBee"
			header={<EmailHeader title="CoderBee" subtitle="Discover our latest products." badge="NEW ARRIVALS" />}>
			<div>Soon</div>
		</BaseEmail>
	)
}

export default NewArrivals
