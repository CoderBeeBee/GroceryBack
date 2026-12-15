import { DEFAULT_EMAIL_ADDRESSES } from '../data/defaultEmailAddresses.ts'
import EmailAddresses from '../models/EmailAddresses.model.ts'

export const initAddressesService = async () => {
	const hasAddresses = await EmailAddresses.exists({})

	if (hasAddresses) return

	const operations = DEFAULT_EMAIL_ADDRESSES.map(item => ({
		updateOne: {
			filter: { key: item.key },
			update: { $setOnInsert: item },
			upsert: true,
			runValidators: true,
		},
	}))

	await EmailAddresses.bulkWrite(operations)
}
