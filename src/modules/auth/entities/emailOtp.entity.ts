import { DB_TABLES } from "src/database";
import { Column, Entity, PrimaryColumn } from "typeorm";


@Entity(DB_TABLES.EMAIL_OTP)
export class EmailOtpEntity {

    @PrimaryColumn()
    email: string

    @Column()
    otp_hash: string

    @Column()
    expires_at: Date

    @Column()
    updated_at: Date
}