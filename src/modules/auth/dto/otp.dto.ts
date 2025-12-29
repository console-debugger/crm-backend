import { Type } from "class-transformer";
import { IsDefined, IsNotEmpty, IsString, Length, Matches, ValidateIf } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";
import { IsValidEmail } from "src/common";

export class GenerateOtpDto {
    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY') })
    @IsString()
    @IsValidEmail()
    email: string
}

export class VerifyOtpDto {
    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY') })
    @Length(6, 6, { message: i18nValidationMessage('validation.OTP_LENGTH_INVALID') })
    @Matches(/^\d{6}$/, { message: i18nValidationMessage('validation.OTP_INVALID') })
    @IsString({ message: i18nValidationMessage('validation.MUST_BE_STRING') })
    otp: string

    @IsDefined({ message: i18nValidationMessage('validation.KEY_EMAIL_REQUIRED') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.SHOULD_NOT_BE_EMPTY') })
    @IsString({ message: i18nValidationMessage('validation.MUST_BE_STRING') })
    @IsValidEmail()
    email: string
}