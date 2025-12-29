import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EmailOtpEntity } from "./entities";
import { UsersModule } from "../users";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";


@Module({
    imports: [
        TypeOrmModule.forFeature([EmailOtpEntity]),
        UsersModule
    ],
    controllers: [AuthController],
    providers: [AuthService]
})

export class AuthModule { }