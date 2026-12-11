import ConfirmRegistration from '../../../modules/emails/templates/ConfirmRegistration.tsx'
import { EmailTemplatesContentTypes } from '../../../modules/emails/types/emailTemplatesContent.types.ts'

export const confirm_registration = {
	component: ConfirmRegistration,
	name: 'User registration confirmation',
	
	availableVariables: [
		{
			key: 'brandName',
			description: 'Brand name',
			example: 'CoderBee',
		},
		{
			key: 'userEmail',
			description: 'User email',
			example: 'coderBee@proton.me',
		},
		{
			key: 'code',
			description: 'Confirmation code',
			example: '772406',
		},
		{
			key: 'expireAt',
			description: 'Expire code time',
			example: '15min',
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
			subject: 'Confirm your account registration | {{brandName}}',
			content: {
				previewText: 'Just one more step! Confirm your {{brandName}} account registration',
				title: '{{brandName}}',
				headerSubtitle: 'Just one more step!',
				headerBadge: 'CONFIRM REGISTRATION',
				heading: 'Confirm your registration! ✉️',
				greeting: 'Hey {{userEmail}}!',
				introText: "Thanks for your interest in {{brandName}}! You're just one step away from joining our community.",
				body: 'Please confirm your account registration by entering the code below. Once confirmed, you will have access to all the features of your account.',
				code:'{{code}}',
				expiryNotice: 'This verification code expires in {{expireAt}}',
				signOff: 'Best regards.',
				teamText: 'Team {{brandName}}',
				disclaimerText:
					"Didn't sign up for an account? Don't worry! Just ignore this email. The account won't be created.",
			} satisfies EmailTemplatesContentTypes,
		},
		pl: {
			subject: 'Potwierdź rejestrację konta w serwisie | {{brandName}}',
			content: {
				previewText: 'Jeszcze tylko jeden krok! Potwierdź rejestrację konta w serwisie {{brandName}}',
				title: '{{brandName}}',
				headerSubtitle: 'Został tylko jeden krok!',
				headerBadge: 'POTWIERDŹ REJESTRACJĘ',
				heading: 'Potwierdź swoją rejestracje! ✉️',
				greeting: 'Cześć {{userEmail}}!',
				introText:
					'Dziękujemy za zainteresowanie {{brandName}}! Dzieli Cię tylko jeden krok od dołączenia do naszej społeczności.',
				body: 'Prosimy o potwierdzenie rejestracji konta poprzez wpisanie poniższego kodu. Po potwierdzeniu uzyskasz dostęp do wszystkich funkcji swojego konta.',
				code:'{{code}}',
				expiryNotice: 'Kod weryfikacyjny wygasa za {{expireAt}}.',
				signOff: 'Pozdrawiamy,',
				teamText: 'Zespół {{brandName}}',
				disclaimerText:
					'Nie założyłeś konta? Nie martw się! Po prostu zignoruj tę wiadomość e-mail. Konto nie zostanie utworzone.',
			} satisfies EmailTemplatesContentTypes,
		},
		de: {
			subject: 'Bestätigen Sie Ihre Kontoregistrierung | {{brandName}}',
			content: {
				previewText: 'Nur noch ein Schritt! Bestätigen Sie die Registrierung Ihres {{brandName}}-Kontos',
				title: '{{brandName}}',
				headerSubtitle: 'Nur noch ein Schritt!',
				headerBadge: 'ANMELDUNG BESTÄTIGEN',
				heading: 'Bestätigen Sie Ihre Anmeldung! ✉️',
				greeting: 'Hallo {{userEmail}}!',
				introText:
					'Vielen Dank für dein Interesse an {{brandName}}! Du bist nur noch einen Schritt davon entfernt, Teil unserer Community zu werden.',
				body: 'Bitte bestätigen Sie die Registrierung Ihres Kontos, indem Sie den unten stehenden Code eingeben. Nach der Bestätigung haben Sie Zugriff auf alle Funktionen Ihres Kontos.',
				code:'{{code}}',
				expiryNotice: 'Dieser Bestätigungscode läuft in {{expireAt}}.',
				signOff: 'Mit freundlichen Grüßen,',
				teamText: 'Das {{brandName}}-Team',
				disclaimerText:
					'Sie haben sich noch nicht für ein Konto registriert? Keine Sorge! Ignorieren Sie diese E-Mail einfach. Das Konto wird nicht angelegt.',
			} satisfies EmailTemplatesContentTypes,
		},
	},
}
