type createEmailUrlType = {
	slug: string
	params: Record<string, string>
}

export const createEmailUrl = async ({ slug, params }: createEmailUrlType) : Promise<string >=> {
	const url = new URL(slug, process.env.SITE_URL)

	if (params) {
		for (const [k, v] of Object.entries(params)) {
			if (v !== undefined && v !== null) {
				url.searchParams.set(k, String(v))
			}
		}
	}

	return url.toString()
}
