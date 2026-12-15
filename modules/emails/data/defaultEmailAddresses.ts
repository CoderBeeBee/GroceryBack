export const DEFAULT_EMAIL_ADDRESSES = [
	{
		key: 'no_reply',
		name: { en: 'No Reply', pl: 'No Reply', de: 'No Reply' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'support',
		name: { en: 'Support', pl: 'Support', de: 'Support' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'orders',
		name: { en: 'Orders', pl: 'Zamówienia', de: 'Bestellungen' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'returns',
		name: { en: 'Returns', pl: 'Zwroty', de: 'Rücksendungen' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'contact',
		name: { en: 'Contact', pl: 'Kontakt', de: 'Kontakt' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'newsletter',
		name: { en: 'Newsletter', pl: 'Newsletter', de: 'Newsletter' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'privacy',
		name: { en: 'Privacy Policy', pl: 'Polityka Prywatności', de: 'Datenschutzerklärung' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'payments',
		name: { en: 'Payments', pl: 'Płatności', de: 'Zahlungen' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'shipping',
		name: { en: 'Shipping', pl: 'Dostawy', de: 'Versand' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'security',
		name: { en: 'Security', pl: 'Bezpieczeństwo', de: 'Sicherheit' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'sales',
		name: { en: 'Sales', pl: 'Sprzedaż', de: 'Umsatz' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'partners',
		name: { en: 'Partners', pl: 'Partnerzy', de: 'Partner' },
		email: 'codingbeebee@gmail.com',
	},
	{
		key: 'admin',
		name: { en: 'ADMIN', pl: 'ADMIN', de: 'ADMIN' },
		email: 'codingbeebee@gmail.com',
	},
]as const;

export const SENDER_KEYS = DEFAULT_EMAIL_ADDRESSES.map((item) => item.key);

export type SenderNameType = (typeof DEFAULT_EMAIL_ADDRESSES)[number]['key'];