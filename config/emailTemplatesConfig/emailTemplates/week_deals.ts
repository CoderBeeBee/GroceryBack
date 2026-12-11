import DealsOfTheWeek from '../../../modules/emails/templates/DealsOfTheWeek.tsx'



export const week_deals = {
	component: DealsOfTheWeek,
	name: 'Newsletter Subscription Confirmation',
	// Zmienne, które CMS wyświetli jako klikalne przyciski
	availableVariables: [
		{
			key: 'brandName',
			description: 'Nazwa marki (z motywu)',
			example:"CoderBee",
		},
		
		
	],
	fieldLabels: {
		previewText: 'Tekst podglądu (widoczny na liście maili)',
		title: 'Tytuł maila',
		headerSubtitle: 'Podtytuł w nagłówku',
		headerBadge: 'Odznaka (badge) w nagłówku',
		
	} satisfies Record<string, string>,
	// Domyślne treści, które trafią do MongoDB przy pierwszym starcie
	defaults: {
		en: {
			subject: 'Sweet Deals of the Week  | {{brandName}}',
			content: {
				previewText: 'Fresh weekly deals, handpicked just for you.',
				title:'Sweet Deals of the Week | {{brandName}}',
				headerSubtitle: "Your weekly dose of great deals!",
				headerBadge: '"WEEKLY DEALS',
				
			} 
		},
		pl: {
			subject: 'Słodkie okazje tygodnia | {{brandName}}',
			content: {
				previewText: 'Najlepsze promocje i nowości wybrane specjalnie dla Ciebie.',
				title: 'Słodkie okazje tygodnia | {{brandName}}',
				headerSubtitle: 'Twoja cotygodniowa porcja świetnych okazji!',
				headerBadge: 'COTYGODNIOWE OKAZJE',
				
			} 
		},
		de: {
			subject: 'Tolle Angebote der Woche | {{brandName}}',
			content: {
				previewText: 'Frische wöchentliche Angebote, speziell für Sie ausgewählt.',
				title: 'Tolle Angebote der Woche | {{brandName}}',
				headerSubtitle: 'Ihre wöchentliche Dosis toller Angebote!',
				headerBadge: 'WOCHENANGEBOTE',
				
			} 
		},
	},
}
