import BaseEmail from '../components/BaseEmail.tsx'
import EmailHeader from '../components/EmailHeader.tsx'
import { NewsletterEmailType } from '../types/newsletter.types.ts'



const DealsOfTheWeek = ({ unsubscribeUrl }: NewsletterEmailType) => {
	return (
		<BaseEmail
			footer={{ showSubscriptionNotice: true, unsubscribeUrl }}
			preview="The Weekly Buzz | CoderBee"
			header={<EmailHeader title="CoderBee" subtitle="Your weekly dose of great deals!" badge="WEEKLY BUZZ" />}>
			<div>Soon</div>
		</BaseEmail>
	)
}

export default DealsOfTheWeek
