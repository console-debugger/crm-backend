import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { REGEX } from "src/common/constants";


@ValidatorConstraint()
export class MobileValidator implements ValidatorConstraintInterface {

    validate(value: any): boolean {
        if (value === undefined || value === null || value === '') return true
        else if (typeof value === "number") return true
        return REGEX.MOBILE.test(value)
    }

    defaultMessage(validationArguments?: ValidationArguments): string {
        return 'Please enter a valid mobile number'
    }
}


@ValidatorConstraint()
export class EmailValidator implements ValidatorConstraintInterface {
    validate(value: any,): boolean {
        if (value === undefined || value === null || value === '') return true
        else if (typeof value === "number") return true
        return REGEX.EMAIL.test(value)
    }

    defaultMessage(validationArguments?: ValidationArguments): string {
        return 'Please enter valid email address'
    }
}