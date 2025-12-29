import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      stopAtFirstError: true,
      transform: false
    })
  )
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new I18nValidationExceptionFilter({
    detailedErrors: false, // clean messages only
  }),)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
