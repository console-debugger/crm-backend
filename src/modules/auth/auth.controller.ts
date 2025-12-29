import { Body, Controller, Post } from "@nestjs/common";
import { ROUTES } from "src/routes";
import { GenerateOtpDto, LoginDto, RegisterDto, VerifyOtpDto } from "./dto";
import { convertOtpTohash, generate6DigitOtp } from "src/common";
import { I18n, I18nContext } from "nestjs-i18n";
import { UsersService } from "../users";

@Controller(ROUTES.AUTH.BASE)
export class AuthController {

    constructor(private readonly userService: UsersService) { }

    @Post(ROUTES.AUTH.LOGIN)
    loginUser(@Body() loginDto: LoginDto, @I18n() i18n: I18nContext) {
        return {
            message: i18n.t('locale.LOGIN_SUCCESS'),
            data: {
                email: loginDto.email
            }
        }
    }

    @Post(ROUTES.AUTH.REGISTER)
    async registerUser(@Body() registerdto: RegisterDto, @I18n() i18n: I18nContext) {
        const user = await this.userService.createUser(registerdto)
        return {
            message: i18n.t('locale.USER_CREATED_SUCCESSFULLY'),
            data: user
        }
    }

    @Post(ROUTES.AUTH.GENERATE_OTP)
    generateOtp(@Body() generateOtpDto: GenerateOtpDto, @I18n() i18n: I18nContext) {
        const generatedOtp = generate6DigitOtp()
        return {
            message: i18n.t('locale.OTP_SENT_SUCCESSFULLY'),
            data: {
                otp: generatedOtp,
                hash: convertOtpTohash(generatedOtp)
            }
        }
    }

    @Post(ROUTES.AUTH.VERIFY_OTP)
    verifyOtp(@Body() otpReq: VerifyOtpDto, @I18n() i18n: I18nContext) {
        return {
            message: i18n.t('locale.OTP_VERIFIED_SUCCESSFULLY'),
            data: {
                otp: otpReq.otp,
                hash: convertOtpTohash(otpReq.otp)
            }
        }
    }
}