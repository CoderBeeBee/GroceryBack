import cron from 'node-cron'
import processNewsletter from '../batch/processNewsletter.ts'

cron.schedule(
	'*/2 * * * *',
	async () => {
		try {
			await processNewsletter()
		} catch (err) {
			console.error('Newsletter cron error:', err)
		}
	},
	{
		timezone: 'Europe/Warsaw',
	},
)
