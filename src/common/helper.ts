import { randomInt, createHash } from "crypto";
import { hash } from 'bcrypt';
import { HttpException, HttpStatus } from "@nestjs/common";
import { i18nValidationMessage } from "nestjs-i18n";

export function generate6DigitOtp(): string {
    return randomInt(100000, 1000000).toString();
}

export function convertOtpTohash(otp: string): string {
    return createHash('sha256').update(otp).digest('hex');
}

export async function convertPasswordHash(password: string): Promise<string> {
    if (!password) return ''
    const hashedPassword = await hash(password, 10);
    return hashedPassword;
}

export function throwHttpException(message: string, statusCode?: number) {
    if (!message) return
    const code = statusCode || HttpStatus.BAD_REQUEST
    throw new HttpException({
        success: false,
        message,
        timestamp: new Date().toISOString(),
    }, code)
}