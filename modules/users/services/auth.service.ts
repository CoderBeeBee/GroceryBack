import { verify } from 'argon2'
import { CustomError } from '../../../utils/customError.ts'
import User from '../model/User.model.ts'
import { Request, Response } from 'express'

export const authenticateUser = async (email: string, password: string) => {
	const user = await User.findOne({ email }).select('+password')
	
	if (!user) {
		throw new CustomError({ message: 'invalidCredentials', statusCode: 401 })
	}

	// 1. Najpierw sprawdzamy hasło (ochrona przed enumeracją użytkowników)
	const isPasswordValid = await verify(user.password, password)
	if (!isPasswordValid) {
		throw new CustomError({ message: 'invalidCredentials', statusCode: 401 })
	}

	// 2. Dopiero potem statusy konta
	if (!user.isVerified) {
		throw new CustomError({ message: 'userNotVerified', statusCode: 400 })
	}

	if (user.status !== 'active') {
		throw new CustomError({ message: 'accountInactive', statusCode: 400 })
	}

	await User.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } })

	return user
}

export const signOutService = async (req: Request, res: Response) => {
	const userId = req.user?._id
	if (!userId) {
		throw new CustomError({ message: 'Not authorized', statusCode: 401 })
	}

	await User.updateOne({ _id: userId }, { $set: { lastLogout: new Date() } })
}
