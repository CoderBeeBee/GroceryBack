import { CustomError } from "../../../utils/customError.ts"
import Subscriptions from "../model/SubscriptionsModel.ts"



export const removeSubscriberService = async(email:string,token:string)=>{
    if (!email || !token || typeof token !== 'string') {
		throw new CustomError({
			message: 'Invalid verification token or email',
			statusCode: 400,
		})
	}

	const subscriber = await Subscriptions.findOneAndDelete({ email, tokenHash: token })

	if (!subscriber) throw new CustomError({ message: 'Subscriber do not exists', statusCode: 404 })
}