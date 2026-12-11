
import { confirm_registration } from './emailTemplates/confirm_registration.ts'
import { confirm_subscription } from './emailTemplates/confirm_subscription.ts'
import { footer } from './emailTemplates/footer.ts'
import { week_deals } from './emailTemplates/week_deals.ts'

export const EMAIL_TEMPLATES_CONFIG = {
	confirm_subscription,
	confirm_registration,
	week_deals,
	footer
}
