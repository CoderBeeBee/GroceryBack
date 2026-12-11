import { generateOTP } from '../../../redis/generateOTP.ts'
import { saveOTP } from '../../../redis/saveOTP.ts'
import { CustomError } from '../../../utils/customError.ts'
import { sendDynamicEmail } from '../../emails/services/sendDynamicEmail.service.ts'
import { getSettingsService } from '../../settings/services/get.service.ts'
import User from '../model/User.model.ts'

export const resendCodeService = async (email: string) => {
	const settings = await getSettingsService()
	if (!email && email !== 'string') throw new CustomError({ message: 'INVALID_EMAIL', statusCode: 400 })

	const existingUser = await User.findOne({ email })
	if (!existingUser) {
		throw new CustomError({ message: 'USER_NOT_FOUND', statusCode: 404 })
	}
	if (existingUser.isVerified) {
		throw new CustomError({ message: 'USER_VERIFIED', statusCode: 409 })
	}

	try {
		const rawCode =  generateOTP()

		await saveOTP(email, rawCode)

		await sendDynamicEmail({
			sender: `${settings.contact.email}`,
			recipient: email,
			slug: 'confirm_registration',
			rawCode,
			locale: existingUser.language,
		})
	} catch (error) {
		throw error
	}
}
