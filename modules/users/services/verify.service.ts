import { verifyOTP } from '../../../redis/verifyOTP.ts'
import { CustomError } from '../../../utils/customError.ts'
import User from '../model/User.model.ts'

export const verifyRegistrationService = async (email: string, code: string) => {
	const existingUser = await User.findOne({ email })
	if (!existingUser) {
		throw new CustomError({ message: 'USER_NOT_FOUND', statusCode: 404 })
	}
	if (existingUser.isVerified) {
		throw new CustomError({ message: 'USER_VERIFIED', statusCode: 409 })
	}

	
	await verifyOTP(email, code)

	
	await User.updateOne({ _id: existingUser._id, isVerified: false }, { $set: { isVerified: true,
		status:'active'
	 } })
}
