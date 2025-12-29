import { IsDefined, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";
import { IsValidEmail, IsValidMobile } from "src/common";
import { GenderEnum } from "src/common/enums";

export class RegisterDto {

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString()
    name: string;

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString()
    username: string

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsEnum(GenderEnum)
    gender: GenderEnum

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString()
    @IsValidMobile()
    mobile: string;

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString()
    @IsValidEmail()
    email: string

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString()
    password: string

}

export class LoginDto {
    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY')})
    @IsString({ message: i18nValidationMessage('validation.MUST_BE_STRING') })
    @IsValidEmail()
    email: string

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message:i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY') })
    @IsString({ message: i18nValidationMessage('validation.MUST_BE_STRING') })
    password: string
}