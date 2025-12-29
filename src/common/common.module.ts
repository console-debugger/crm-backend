import { Module } from "@nestjs/common";
import { EmailValidator, MobileValidator } from "./decorators/validation/validator";

@Module({
    providers: [MobileValidator,EmailValidator],
    exports: [MobileValidator,EmailValidator]
})

export class CommonModule { }