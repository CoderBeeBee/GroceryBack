import { redis } from './createRedisClient.ts'
import { hashOTP } from './generateOTP.ts'

// 1. ZAPIS KODU PRZY REJESTRACJI
export const saveOTP = async (email: string, rawCode: string) => {
	const normalizedEmail = email.toLowerCase().trim()

	const otpKey = `otp:verify:${normalizedEmail}`
	const cooldownKey = `otp:cooldown:${normalizedEmail}`
	const codeHash = hashOTP(rawCode)

	// Zapisujemy hash kodu i resetujemy licznik prób
	await redis.hSet(otpKey, {
		code_hash: codeHash,
		attempts: 0,
	})

	// Ustawiamy wygasanie na 15 minut (900 sekund)
	await redis.expire(otpKey, 900)

	// Ustawiamy blokadę ponownej wysyłki na 60 sekund
	await redis.set(cooldownKey, '1', { EX: 60 })
}
