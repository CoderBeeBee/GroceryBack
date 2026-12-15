import { BrevoClient } from "@getbrevo/brevo"

let brevoClient: BrevoClient | null = null
export const getBrevoClient = () => {
    if (!brevoClient) {
        const apiKey = process.env.BREVO_API_KEY
        if (!apiKey) {
            throw new Error('The BREVO_API_KEY environment variable is missing!')
        }
        brevoClient = new BrevoClient({ apiKey })
    }
    return brevoClient
}