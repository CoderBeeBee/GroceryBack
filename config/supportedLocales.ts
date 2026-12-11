export const SUPPORTED_LOCALES = ['pl', 'en','de'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]