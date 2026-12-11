import { Request, Response } from 'express'
import { createUserType } from '../schemas/createUser.schema.ts'
import { createUserService } from '../services/create.service.ts'

const createUser = async (req: Request, res: Response) => {
	const { email, password, firstName, lastName, locale,consents } = req.validatedBody as unknown as createUserType
	
	await createUserService({ email, password, firstName, lastName, consents,locale })


	 res.status(201).json({ message: 'REGISTRATION_COMPLETE' })
}

export { createUser }
