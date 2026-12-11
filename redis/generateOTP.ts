import {  createHmac, randomInt } from 'node:crypto'

export const generateOTP = () => {
	return randomInt(0, 1000000).toString().padStart(6, '0')
}

export const hashOTP = (code: string) => {
	const secret = process.env.OTP_SECRET

    if (!secret) {
    throw new Error('Brak zmiennej środowiskowej OTP_SECRET');
  }
	return createHmac('sha256',secret).update(code).digest('hex')
}
