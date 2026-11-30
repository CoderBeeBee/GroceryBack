import { ReactElement } from "react"

export type sendMailType = {
    sender:string,
    subject:string,
    recipient:string,
    replyTo?:string | undefined,
    template:ReactElement
}