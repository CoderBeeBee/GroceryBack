export class CustomError extends Error {
	statusCode: number
	errorName: string
	error?: Error | null
	errors: Record<string, string | string[]> | unknown | null
	isVerified?: boolean

	constructor({
		errorName = 'CustomError',
		message,
		statusCode,
		error,
		errors,
		isVerified,
	}: {
		errorName?: string
		message: string
		statusCode: number
		errors?: Record<string, string | string[]> | unknown | null
		error?: Error
		isVerified?: boolean
	}) {
		super(message, error)

		this.errorName = errorName
		this.statusCode = statusCode
		this.errors = errors
		this.error = error
		this.isVerified = isVerified

		Error.captureStackTrace(this, this.constructor)
	}
}
