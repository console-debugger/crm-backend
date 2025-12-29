import { Module } from '@nestjs/common';
import { I18nModule, AcceptLanguageResolver } from 'nestjs-i18n';
import * as path from 'path';

@Module({
    imports: [
        I18nModule.forRoot({
            fallbackLanguage: 'en',
            loaderOptions: {
                path: path.join(__dirname, '/'),
                watch: true,
                extension: '.json',
            },
            resolvers: [AcceptLanguageResolver]
        })
    ]
})
export class I18nConfigModule { }
