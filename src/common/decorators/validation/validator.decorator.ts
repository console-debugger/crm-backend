import { registerDecorator } from "class-validator"
import { EmailValidator, MobileValidator } from "./validator"

export function IsValidMobile() {
    return (object: Object, propertyName: string) => {
        registerDecorator({
            target: object.constructor,
            propertyName,
            validator: MobileValidator
        })
    }
}


export function IsValidEmail() {
    return (object: Object, propertyName: string) => {
        registerDecorator({
            propertyName,
            target: object.constructor,
            validator: EmailValidator
        })
    }
}