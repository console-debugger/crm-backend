import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { EmailOtpEntity } from "./entities";
import { Repository } from "typeorm";
import { SaveOtpDataInterface } from "./interfaces";
import { UsersService } from "../users";

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(EmailOtpEntity)
        private readonly emailOtpRepo: Repository<EmailOtpEntity>,
        private readonly userService: UsersService
    ) { }

    async saveOtpHash(otpData: SaveOtpDataInterface) {
        await this.userService.ensureUserExists(otpData.email)
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000)
        await this.emailOtpRepo.upsert({
            ...otpData,
            expires_at: expiresAt
        }, ['email'])
    }

}