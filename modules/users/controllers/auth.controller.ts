import { type Request, type Response } from 'express'
import { signInType } from '../schemas/signIn.schema.ts'
import { authenticateUser, signOutService } from '../services/auth.service.ts'
import { generateToken } from '../../../utils/generateToken.ts'

const signIn = async (req: Request, res: Response) => {
	const { email, password } = req.validatedBody as unknown as signInType

	const user = await authenticateUser(email, password)

	generateToken(res, user._id.toString(), user.role)

	return res.status(200).json({
		id: user._id,
		firstName: user.firstName,
		lastName: user.lastName,
		image: user.image?.src,
		role: user.role,
	})
}

const signOut = async (req: Request, res: Response) => {
	const isProd = process.env.NODE_ENV === 'production'

	await signOutService(req,res)

	res.clearCookie('jwt', {
		httpOnly: true,
		secure: isProd,
		sameSite: isProd ? 'none' : 'strict',
	})

	return res.status(200).json({ message: 'You have been successfully logged out.' })
}

export { signIn, signOut }
