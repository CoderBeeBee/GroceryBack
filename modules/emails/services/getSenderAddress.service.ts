import { CustomError } from '../../../utils/customError.ts'
import { SenderNameType } from '../data/defaultEmailAddresses.ts'
import EmailAddresses from '../models/EmailAddresses.model.ts'

export const getSenderAddressService = async (key: SenderNameType) => {
	const emailAddresses = await EmailAddresses.findOne({ key }).lean()

	if (!emailAddresses) throw new CustomError({ message: 'Email address not found', statusCode: 404 })

	return emailAddresses
}
