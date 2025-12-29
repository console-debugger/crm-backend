import { Module } from '@nestjs/common';
import { CommonModule } from './common';
import { UsersModule } from './modules/users';
import { DatabaseModule } from './database';
import { I18nConfigModule } from './i18n';
import { AuthModule } from './modules/auth';

@Module({
  imports: [
    I18nConfigModule,
    DatabaseModule,
    CommonModule,
    AuthModule,
    UsersModule]
})
export class AppModule { }
