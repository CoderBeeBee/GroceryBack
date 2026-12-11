import { timingSafeEqual } from 'node:crypto'
import { redis } from './createRedisClient.ts'
import { hashOTP } from './generateOTP.ts'
import { CustomError } from '../utils/customError.ts'

export const verifyOTP = async (email: string, userInputCode: string) => {
	const normalizedEmail = email.toLowerCase().trim()
	const otpKey = `otp:verify:${normalizedEmail}`
	const cooldownKey = `otp:cooldown:${normalizedEmail}`
	const data = await redis.hGetAll(otpKey)

	// Brak danych oznacza, że kod wygasł lub nigdy nie istniał
	if (!data || !data.code_hash) throw new CustomError({ message: 'CODE_EXPIRED', statusCode: 400 })

	// Zwiększamy licznik prób o 1 (atomowo)
	const attempts = await redis.hIncrBy(otpKey, 'attempts', 1)

	// Sprawdzamy limit błędnych prób (np. max 5)
	if (attempts > 5) {
		await redis.del(otpKey) // Natychmiastowe unieważnienie kodu
		throw new CustomError({ message: 'TOO_MANY_ATTEMPTS', statusCode: 429 })
	}

	const hashCode =  hashOTP(userInputCode)

	// Porównujemy hashe (używając timingSafeEqual przeciwko atakom czasowym)
	const inputHashBuffer = Buffer.from(hashCode, 'hex')
	const storedHashBuffer = Buffer.from(data.code_hash, 'hex')

	const isValid = timingSafeEqual(inputHashBuffer, storedHashBuffer)

	if (!isValid) throw new CustomError({ message: 'INVALID_CODE', statusCode: 400 })

	// Sukces! Usuwamy kod z Redisa, aby był jednorazowy
	await redis.del([otpKey, cooldownKey])
	return { success: true }
}
