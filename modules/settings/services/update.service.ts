import Settings, { SettingsType } from "../model/Settings.model.ts"

// 3. Użyj w kontrolerze, gdy admin zapisuje nowe ustawienia w panelu
export const updateSettingsService = async (data: Partial<Omit<SettingsType, 'key'>>): Promise<SettingsType> => {
	const updated = await Settings.findOneAndUpdate(
		{ },
		{ $set: data },
		{ returnDocument: 'after', runValidators: true },
	).lean()

	

	return updated!
}