import { CustomError } from "../../../utils/customError.ts"
import EmailAddresses from "../models/EmailAddresses.model.ts"


export const getEmailAddressesService = async() => {
  
    const emailAddresses = await EmailAddresses.find({}).lean()

    if(emailAddresses.length === 0) throw new CustomError({message:'Email addresses not found', statusCode:404})

        return emailAddresses
}

