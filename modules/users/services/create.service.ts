import User from '../model/User.model.ts'
import { CustomError } from '../../../utils/customError.ts'
import cloudinaryInitials from '../../../utils/cloudinaryInitials.ts'
import LegalDocuments from '../../legalDocuments/model/LegalDocuments.ts'
import { Types } from 'mongoose'
import { createCryptoToken } from '../../../utils/createCryptoToken.ts'
import { createUserType } from '../schemas/createUser.schema.ts'
import { sendDynamicEmail } from '../../emails/services/sendDynamicEmail.service.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import { saveOTP } from '../../../redis/saveOTP.ts'
import { generateOTP } from '../../../redis/generateOTP.ts'



export const createUserService = async ({ email, password, firstName, lastName,consents,locale }: createUserType) => {
	const settings = await getSettingsService()
	const existingUser = await User.findOne({ email })

	if (existingUser) {
		throw new CustomError({ message: 'USER_EXIST', statusCode: 409 })
	}

	const imageUrl = await cloudinaryInitials(firstName, lastName)

	const privacy = await LegalDocuments.findOne({
		type: 'privacyPolicy',
		language: locale.toUpperCase(),
		isActive: true,
	}).select('_id')
	const terms = await LegalDocuments.findOne({
		type: 'terms',
		language: locale.toUpperCase(),
		isActive: true,
	}).select('_id')
	const {tokenHash,tokenExpiresAt} = await createCryptoToken()

	const newUser = new User({
		email,
		password,
		firstName,
		lastName,
		image: {
			src: imageUrl,
		},
		tokenHash,
		tokenExpiresAt,
		language:locale,
		consents: {
			privacyPolicy: {
				documentId: new Types.ObjectId(`${privacy?._id}`),
				acceptedAt: new Date(),
			},
			terms: {
				documentId: new Types.ObjectId(`${terms?._id}`),
				acceptedAt: new Date(),
			},
		},
	})
	await newUser.save()

	try {

		const rawCode =  generateOTP()

		await saveOTP(email, rawCode)

		await sendDynamicEmail({
			sender:`${settings.contact.email}`,
			recipient:email,
			slug:'confirm_registration',
			rawCode,
			locale
		})

	} catch (error) {
		
		if(error) await User.findOneAndDelete({email})


		throw error
	}
}
