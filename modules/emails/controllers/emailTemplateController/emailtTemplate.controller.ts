import { EMAIL_TEMPLATES_CONFIG } from '../../../../config/emailTemplatesConfig/emailTemplates.ts'
import EmailTemplate from '../../models/EmailTemplate.model.ts'

const syncEmailTemplates = async () => {
	const operations = []

	for (const [slug, config] of Object.entries(EMAIL_TEMPLATES_CONFIG)) {
		for (const [locale, defaultData] of Object.entries(config.defaults)) {
			operations.push({
				updateOne: {
					filter: { slug, locale },
					update: {
						$set: {
							name: config.name,
							availableVariables: config.availableVariables,
							fieldLabels:config.fieldLabels
						},
						$setOnInsert: {
							slug,
							locale,
							subject: defaultData.subject,
							content: defaultData.content,
						},
					},
					upsert: true,
				},
			})
		}
	}

    if(operations.length > 0) {
        await EmailTemplate.bulkWrite(operations)
        console.log('✅ Email templates synchronized with the database.');
    }
}



