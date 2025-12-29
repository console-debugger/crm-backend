import { Module } from '@nestjs/common';
import { CommonModule } from './common';
import { AuthController } from './modules/auth/auth.controller';
import { UsersModule } from './modules/users';
import { DatabaseModule } from './database';
import { I18nConfigModule } from './i18n';

@Module({
  imports: [
    I18nConfigModule,
    DatabaseModule,
    CommonModule,
    UsersModule],
  controllers: [AuthController]
})
export class AppModule { }
