import {  SenderNameType } from "../data/defaultEmailAddresses.ts"
import { TEMPLATES_MAP } from "../data/templates_map.ts"


type slugTypes = keyof typeof TEMPLATES_MAP

export type sendDynamicEmailType = {
	sender:  SenderNameType
	recipient: string
	replyTo?: string | undefined
	slug: slugTypes
	url?: string
	locale: string
	rawCode? :string
}
