import { ConfirmSubscription } from '../../../modules/emails/templates/ConfirmSubscription.tsx'
import { EmailTemplatesContentTypes } from '../../../modules/emails/types/emailTemplatesContent.types.ts'

export const confirm_subscription = {
	component: ConfirmSubscription,
	name: 'Potwierdzenie subskrypcji newslettera',
	// Zmienne, które CMS wyświetli jako klikalne przyciski
	availableVariables: [
		{
			key: 'brandName',
			description: 'Nazwa marki (z motywu)',
			example: 'CoderBee',
		},
		{
			key: 'userEmail',
			description: 'Email użytkownika',
			example: 'coderBee@proton.me',
		},
	],
	fieldLabels: {
		previewText: 'Tekst podglądu (widoczny na liście maili)',
		title: 'Tytuł maila (widoczny w )',
		headerSubtitle: 'Podtytuł w nagłówku',
		headerBadge: 'Odznaka (badge) w nagłówku',
		heading: 'Główny nagłówek wiadomości',
		greeting: 'Powitanie (np. Cześć!)',
		introText: 'Akapit wprowadzający',
		body: 'Wyjaśnienie (treść główna)',
		buttonText: 'Tekst na przycisku',
		expiryNotice: 'Informacja o czasie wygaśnięcia linku',
		signOff: 'Zwrot pożegnalny (np. Pozdrawiamy)',
		teamText: 'Podpis zespołu',
		disclaimerText: 'Informacja w ramce na dole (stopka)',
	} satisfies EmailTemplatesContentTypes,
	// Domyślne treści, które trafią do MongoDB przy pierwszym starcie
	defaults: {
		en: {
			subject: 'Confirm your newsletter subscription | {{brandName}}',
			content: {
				previewText: 'One more step! Confirm your {{brandName}} newsletter subscription 🐝',
				title: '{{brandName}}',
				headerSubtitle: 'One more step to go!',
				headerBadge: 'CONFIRM EMAIL',
				heading: 'Confirm your subscription! ✉️',
				greeting: 'Hey {{userEmail}}!',
				introText: "Thanks for your interest in {{brandName}}! You're just one step away from joining our community.",
				body: "Please confirm your email address by clicking the button below. Once confirmed, you'll start receiving our latest deals, product updates and exclusive offers.",
				buttonText: 'Confirm my email',
				expiryNotice: 'This confirmation link expires in 24H.',
				signOff: 'Best regards.',
				teamText: 'Team {{brandName}}',
				disclaimerText:
					"Didn't request this subscription? No worries! Simply ignore this email. Your email address won't be subscribed.",
			} satisfies EmailTemplatesContentTypes,
		},
		pl: {
			subject: 'Potwierdź subskrypcję newslettera | {{brandName}}',
			content: {
				previewText: 'Jeszcze jeden krok! Potwierdź zapis do newslettera {{brandName}} 🐝',
				title: '{{brandName}}',
				headerSubtitle: 'Został tylko jeden krok!',
				headerBadge: 'POTWIERDŹ E-MAIL',
				heading: 'Potwierdź swoją subskrypcję! ✉️',
				greeting: 'Cześć {{userEmail}}!',
				introText:
					'Dziękujemy za zainteresowanie {{brandName}}! Dzieli Cię tylko jeden krok od dołączenia do naszej społeczności.',
				body: 'Potwierdź swój adres e-mail, klikając przycisk poniżej. Po potwierdzeniu zaczniesz otrzymywać najnowsze informacje, aktualizacje i oferty specjalne.',
				buttonText: 'Potwierdzam adres e-mail',
				expiryNotice: 'Link potwierdzający wygasa za 24 godziny.',
				signOff: 'Pozdrawiamy,',
				teamText: 'Zespół {{brandName}}',
				disclaimerText:
					'Nie zapisywałeś się do newslettera? Żaden problem! Po prostu zignoruj tę wiadomość, a Twój adres nie zostanie dodany do listy.',
			} satisfies EmailTemplatesContentTypes,
		},
		de: {
			subject: 'Newsletter-Anmeldung bestätigen | {{brandName}}',
			content: {
				previewText: 'Nur noch ein Schritt! Bestätige deine Anmeldung für den {{brandName}}-Newsletter ',
				title: '{{brandName}}',
				headerSubtitle: 'Nur noch ein Schritt!',
				headerBadge: 'E-MAIL BESTÄTIGEN',
				heading: 'Bestätige dein Abonnement! ✉️',
				greeting: 'Hallo {{userEmail}}!',
				introText:
					'Vielen Dank für dein Interesse an {{brandName}}! Du bist nur noch einen Schritt davon entfernt, Teil unserer Community zu werden.',
				body: 'Bestätige deine E-Mail-Adresse, indem du auf die Schaltfläche unten klickst. Nach der Bestätigung erhältst du die neuesten Informationen, Updates und Sonderangebote.',
				buttonText: 'E-Mail-Adresse bestätigen',
				expiryNotice: 'Der Bestätigungslink läuft in 24 Stunden ab.',
				signOff: 'Mit freundlichen Grüßen,',
				teamText: 'Das {{brandName}}-Team',
				disclaimerText:
					'Sie haben sich nicht für den Newsletter angemeldet? Kein Problem! Ignorieren Sie diese Nachricht einfach, dann wird Ihre E-Mail-Adresse nicht in den Verteiler aufgenommen.',
			} satisfies EmailTemplatesContentTypes,
		},
	},
}
