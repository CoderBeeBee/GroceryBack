import { createHash, randomBytes } from 'crypto'

export const createCryptoToken = async (token?: string) => {
	const newToken = randomBytes(32).toString('hex')

	const tokenToHash = token ? token : newToken
	const tokenHash = createHash('sha256').update(String(tokenToHash)).digest('hex')

	const newTokenHash = createHash('sha256').update(String(newToken)).digest('hex')

	const tokenExpiresAt  = new Date(Date.now() + 24 * 60 * 60 * 1000)

	return {
		newToken,
		tokenHash,
		newTokenHash,
		tokenExpiresAt ,
	}
}
