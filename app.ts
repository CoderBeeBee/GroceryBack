import express from 'express'
import dotenv from 'dotenv'
import helmet from 'helmet'
import morgan from 'morgan'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import connectDB from './config/connectDB.ts'
import disconnectDB from './config/disconnetDB.ts'
import errorHandler from './middlewares/errorHandler.ts'
import userRoutes from './modules/users/routes/user.routes.ts'
import reviewsRoutes from './modules/reviews/routes/reviews.routes.ts'
import subscriptionRoutes from './modules/subscriptions/routes/subscription.routes.ts'
import settingsRoutes from './modules/settings/routes/setting.routes.ts'
import { type HydratedDocument } from 'mongoose'
import { type UserType } from './modules/users/model/User.model.ts'
import './jobs/newsletter.job.ts'
import { initSettingsService } from './modules/settings/services/init.service.ts'
import { connectRedis } from './redis/createRedisClient.ts'
import { initAddressess } from './modules/emails/controllers/emailAddressesControllers/initAddressess.controller.ts'
declare global {
	namespace Express {
		interface Request {
			validatedQuery?: unknown
			validatedBody?: unknown
			validatedParams?: unknown
			user?: HydratedDocument<UserType> | null
		}
	}
}

dotenv.config()
const app = express()
app.set('trust proxy', 1)
const PORT = process.env.PORT || 9000

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(helmet())
app.use(helmet.crossOriginResourcePolicy({ policy: 'cross-origin' }))
app.use(
	cors({
		origin: process.env.SITE_URL,
		credentials: true,
	}),
)
app.use(cookieParser())
app.use(morgan('common'))

app.use('/api/v1/users', userRoutes)
app.use('/api/v1/reviews', reviewsRoutes)
app.use('/api/v1/subscription', subscriptionRoutes)
app.use('/api/v1/settings', settingsRoutes)

app.use(errorHandler)

let server: any

const startSever = async () => {
	try {
		await connectDB()
		await connectRedis()
		await initSettingsService()
		await initAddressess()

		server = app.listen(PORT, async () => {
			console.log(`Server is running on PORT:${PORT}`)
		})
	} catch (error) {
		console.log(`Cannot connect to the server: ${error}`)
	}
}

startSever()

process.on('unhandledRejection', async (error: Error) => {
	console.log(`Unhandled Rejection : ${error}`)

	process.exit(1)
})

process.on('uncaughtException', async (error: Error) => {
	console.log(`Uncaught exception : ${error}`)

	process.exit(1)
})

process.on('SIGTERM', async () => {
	console.log(`SIGTERM signal received : closing HTTP server`)

	server.close(async () => {
		await disconnectDB()
		console.log(`HTTP server closed`)
		process.exit(0)
	})
})
