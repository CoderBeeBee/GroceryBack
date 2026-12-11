import { TEMPLATES_MAP } from "../data/templates_map.ts"


type slugTypes = keyof typeof TEMPLATES_MAP

export type sendDynamicEmailType = {
	sender: string
	recipient: string
	replyTo?: string | undefined
	slug: slugTypes
	url?: string
	locale: string
	rawCode? :string
}
