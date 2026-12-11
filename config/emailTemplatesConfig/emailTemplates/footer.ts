import EmailFooter from '../../../modules/emails/components/EmailFooter.tsx'

export const footer = {
	component: EmailFooter,
	name:'Email footer template',
	availableVariables: [
		{
			key: 'brandName',
			description: 'Nazwa marki (z motywu)',
			example: 'CoderBee',
		},
	],
	fieldLabels: {
		allRights: 'Tekst podglądu (widoczny na liście maili)',
		subscriptionNotice: 'Tytuł maila',
		urlText: 'Podtytuł w nagłówku',
		autoText: 'Odznaka (badge) w nagłówku',
		
	} satisfies Record<string, string>,
	// Domyślne treści, które trafią do MongoDB przy pierwszym starcie
	defaults: {
		en: {
			
			content: {
				allRights: 'All rights reserved.',
				subscriptionNotice: 'You’re receiving this email because you subscribed to our newsletter.',
				urlText: 'Unsubscribe from this newsletter',
				autoText: 'This message was sent automatically. Please do not reply.',
			},
		},
		pl: {
			
			content: {
				allRights: 'Wszelkie prawa zastrzeżone.',
				subscriptionNotice: 'Otrzymujesz tę wiadomość e-mail, ponieważ zapisałeś się do naszego newslettera.',
				urlText: 'Anuluj subskrypcję tego newslettera',
				autoText: 'Ta wiadomość została wysłana automatycznie. Prosimy nie odpowiadać.',
			},
		},
		de: {
			
			content: {
				allRights: 'Alle Rechte vorbehalten.',
				subscriptionNotice: 'Sie erhalten diese E-Mail, weil Sie unseren Newsletter abonniert haben.',
				urlText: 'Diesen Newsletter abbestellen',
				autoText: 'Diese Nachricht wurde automatisch versendet. Bitte antworten Sie nicht.',
			},
		},
	},
}
