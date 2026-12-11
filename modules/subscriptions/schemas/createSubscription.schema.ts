import z from "zod";
import { SUPPORTED_LOCALES } from "../../../config/supportedLocales.ts";



export const createSubscriptionSchema = z.object({
    email:z.email().trim().toLowerCase().min(6, { error: 'EMAIL_TO_SHORT' }).max(254,{error:'EMAIL_TO_LONG'}),
    locale:z.enum(SUPPORTED_LOCALES,{error:'INVALID_OR_UNSUPPORTED_LOCALE'})
})

export type createSubscriptionSchemaType = z.infer<typeof createSubscriptionSchema>