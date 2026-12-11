import Settings from '../model/Settings.model.ts'
import { LeanSettings } from './get.service.ts'

export const initSettingsService = async (): Promise<LeanSettings> => {
	const settings = await Settings.findOneAndUpdate(
		{},
		{
			$setOnInsert: {
				name: 'CoderBee',
				description: {
					en: 'Good for you. Good for nature. Bring you 100% organic products, sourced with care and delivered fresh to your door.',
					pl: 'Dobre dla Ciebie. Dobre dla natury. Oferujemy w 100% ekologiczne produkty, starannie dobierane i dostarczane świeże pod Twoje drzwi.',
					de: 'Gut für Sie. Gut für die Natur. Wir bieten Ihnen 100 % Bio-Produkte, die sorgfältig ausgewählt und frisch zu Ihnen nach Hause geliefert werden.',
				},
				logo: 'https://res.cloudinary.com/coding1992/image/upload/v1795885308/logoSVG_e7p8gc.svg',
				contact: {
					email: 'coderBee@proton.me',
					phone: '+48 777 777 777',
				},
				company: {
					name: 'CoderBee',
					nip: '7777777777',
					regon: '777777777',
					country: 'Poland',
					city: 'CoderBee City',
					street: 'CoderBee Way',
					buildingNumber: '77',
					postalCode: '77-777 CoderBee',
				},
				socialMedia: {
					instagram: 'https://www.instagram.com/',
					facebook: 'https://www.facebook.com/',
					tiktok: 'https://www.tiktok.com/',
					youtube: 'https://www.youtube.com/',
				},
			},
		},
		{
			upsert: true,
			returnDocument: 'after',
			runValidators: true,
			setDefaultsOnInsert: true,
		},
	).lean()


	settings && console.log('Settings initialized')

	return settings 
}
