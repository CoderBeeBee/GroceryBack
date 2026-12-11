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

// const EmailTemplate = require('../models/EmailTemplate');
// const { EMAIL_TEMPLATES_CONFIG } = require('../config/emailTemplates');

// async function syncEmailTemplates() {
//   const operations = [];

//   for (const [slug, config] of Object.entries(EMAIL_TEMPLATES_CONFIG)) {
//     for (const [locale, defaultData] of Object.entries(config.defaults)) {
//       operations.push({
//         updateOne: {
//           filter: { slug, locale },
//           update: {
//             // Zawsze aktualizuj metadane z kodu
//             $set: {
//               name: config.name,
//               availableVariables: config.availableVariables
//             },
//             // Ustaw teksty TYLKO przy pierwszym utworzeniu w bazie
//             $setOnInsert: {
//               slug,
//               locale,
//               subject: defaultData.subject,
//               content: defaultData.content
//             }
//           },
//           upsert: true // Utwórz dokument, jeśli nie istnieje
//         }
//       });
//     }
//   }

//   if (operations.length > 0) {
//     await EmailTemplate.bulkWrite(operations);
//     console.log('✅ Szablony e-mail zsynchronizowane z bazą danych.');
//   }
// }

// no_reply: emailAdressessTemplate,
// 		support: emailAdressessTemplate,
// 		orders: emailAdressessTemplate,
// 		returns: emailAdressessTemplate,
// 		contact: emailAdressessTemplate,
// 		newsletter: emailAdressessTemplate,
// 		privacy: emailAdressessTemplate,
// 		payments: emailAdressessTemplate,
// 		shipping: emailAdressessTemplate,
// 		security: emailAdressessTemplate,
// 		sales: emailAdressessTemplate,
// 		partners: emailAdressessTemplate,
// 		admin: emailAdressessTemplate,