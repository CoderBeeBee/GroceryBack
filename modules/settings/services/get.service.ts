import { Types } from 'mongoose'
import Settings, { SettingsType } from '../model/Settings.model.ts'
import { initSettingsService } from './init.service.ts'

export type LeanSettings = SettingsType & { _id: Types.ObjectId, __v:number }
let cachedSettings: LeanSettings | null = null
export const getSettingsService = async (): Promise<LeanSettings> => {
	
	if (cachedSettings) {
		return cachedSettings
	}

	let settings = await Settings.findOne().lean()

	if (!settings) {
		settings = await initSettingsService()
	}

	cachedSettings = settings
	return settings
}

export const invalidateSettingsCache = async () => {
	cachedSettings = null
}
