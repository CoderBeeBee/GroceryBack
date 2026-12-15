import { initAddressesService } from "../../services/initAddresses.service.ts"


export const initAddressess = async()=>{


    await initAddressesService()

    return console.log('Email Addresses initialized');
    
}